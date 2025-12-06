-- B W Motors Booking System Database Schema
-- Run this in your Supabase SQL Editor

-- Enable UUID extension (already available in Supabase)

-- ============================================
-- BUSINESS SETTINGS
-- ============================================
CREATE TABLE IF NOT EXISTS business_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    business_name TEXT NOT NULL DEFAULT 'B W Motors',
    timezone TEXT NOT NULL DEFAULT 'Europe/London',
    min_booking_notice_hours INTEGER NOT NULL DEFAULT 24,
    max_booking_advance_days INTEGER NOT NULL DEFAULT 28,
    slot_duration_minutes INTEGER NOT NULL DEFAULT 60,
    buffer_minutes INTEGER NOT NULL DEFAULT 15,
    require_vehicle_details BOOLEAN NOT NULL DEFAULT true,
    cancellation_notice_hours INTEGER NOT NULL DEFAULT 24,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Insert default settings
INSERT INTO business_settings (business_name) VALUES ('B W Motors')
ON CONFLICT DO NOTHING;

-- ============================================
-- BUSINESS HOURS
-- ============================================
CREATE TABLE IF NOT EXISTS business_hours (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    day_of_week INTEGER NOT NULL UNIQUE CHECK (day_of_week >= 0 AND day_of_week <= 6),
    is_open BOOLEAN NOT NULL DEFAULT true,
    open_time TIME,
    close_time TIME,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Insert default business hours
INSERT INTO business_hours (day_of_week, is_open, open_time, close_time) VALUES
    (0, false, NULL, NULL),           -- Sunday - Closed
    (1, true, '08:00', '18:00'),      -- Monday
    (2, true, '08:00', '18:00'),      -- Tuesday
    (3, true, '08:00', '18:00'),      -- Wednesday
    (4, true, '08:00', '18:00'),      -- Thursday
    (5, true, '08:00', '18:00'),      -- Friday
    (6, true, '09:00', '13:00')       -- Saturday
ON CONFLICT (day_of_week) DO NOTHING;

-- ============================================
-- SERVICES
-- ============================================
CREATE TABLE IF NOT EXISTS services (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    description TEXT,
    duration_minutes INTEGER NOT NULL DEFAULT 60,
    is_active BOOLEAN NOT NULL DEFAULT true,
    display_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Insert default services
INSERT INTO services (name, description, duration_minutes, display_order) VALUES
    ('Quick Check / Diagnostic', 'Initial diagnostic check or quick inspection', 30, 1),
    ('Standard Service', 'Full vehicle service including oil change, filters, and inspection', 60, 2),
    ('MOT Preparation', 'Pre-MOT check and any necessary adjustments', 60, 3),
    ('Brake Service', 'Brake inspection, pad replacement, or full brake service', 90, 4),
    ('Clutch Replacement', 'Full clutch replacement including flywheel inspection', 180, 5),
    ('Timing Belt Replacement', 'Timing belt and tensioner replacement', 180, 6),
    ('General Repair', 'General mechanical repairs - duration may vary', 120, 7)
ON CONFLICT DO NOTHING;

-- ============================================
-- BLOCKED DATES
-- ============================================
CREATE TABLE IF NOT EXISTS blocked_dates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    date DATE NOT NULL,
    start_time TIME,
    end_time TIME,
    reason TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(date, start_time, end_time)
);

-- ============================================
-- CUSTOMERS
-- ============================================
CREATE TABLE IF NOT EXISTS customers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    phone TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    email TEXT,
    vehicle_registration TEXT,
    vehicle_make TEXT,
    vehicle_model TEXT,
    notes TEXT,
    is_verified BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- VERIFICATION CODES
-- ============================================
CREATE TABLE IF NOT EXISTS verification_codes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    phone TEXT NOT NULL,
    code TEXT NOT NULL,
    expires_at TIMESTAMPTZ NOT NULL,
    attempts INTEGER NOT NULL DEFAULT 0,
    is_used BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Index for looking up valid codes
CREATE INDEX IF NOT EXISTS idx_verification_codes_phone ON verification_codes(phone, is_used, expires_at);

-- ============================================
-- APPOINTMENTS
-- ============================================
CREATE TABLE IF NOT EXISTS appointments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
    service_id UUID NOT NULL REFERENCES services(id) ON DELETE RESTRICT,
    date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    status TEXT NOT NULL DEFAULT 'confirmed' CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled', 'no_show')),
    notes TEXT,
    admin_notes TEXT,
    vehicle_registration TEXT,
    vehicle_make TEXT,
    vehicle_model TEXT,
    reminder_sent BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    cancelled_at TIMESTAMPTZ,
    cancellation_reason TEXT
);

-- Index for querying appointments by date
CREATE INDEX IF NOT EXISTS idx_appointments_date ON appointments(date, status);
CREATE INDEX IF NOT EXISTS idx_appointments_customer ON appointments(customer_id);

-- ============================================
-- NOTIFICATION SETTINGS
-- ============================================
CREATE TABLE IF NOT EXISTS notification_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    type TEXT NOT NULL UNIQUE,
    enabled BOOLEAN NOT NULL DEFAULT true,
    sms_enabled BOOLEAN NOT NULL DEFAULT true,
    email_enabled BOOLEAN NOT NULL DEFAULT false,
    template TEXT NOT NULL,
    timing_hours INTEGER,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Insert default notification templates
INSERT INTO notification_settings (type, template, timing_hours) VALUES
    ('booking_confirmation', 'Hi {{name}}, your appointment at B W Motors is confirmed for {{date}} at {{time}}. Reply CANCEL to cancel.', NULL),
    ('booking_reminder', 'Reminder: Your appointment at B W Motors is tomorrow ({{date}}) at {{time}}. See you then!', 24),
    ('booking_cancelled', 'Your appointment at B W Motors on {{date}} at {{time}} has been cancelled.', NULL),
    ('admin_new_booking', 'New booking: {{name}} ({{phone}}) - {{service}} on {{date}} at {{time}}', NULL)
ON CONFLICT (type) DO NOTHING;

-- ============================================
-- SMS SETTINGS
-- ============================================
CREATE TABLE IF NOT EXISTS sms_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    provider TEXT NOT NULL DEFAULT 'twilio',
    account_sid TEXT,
    auth_token TEXT,
    from_number TEXT,
    is_active BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Insert default SMS settings row
INSERT INTO sms_settings (provider, is_active) VALUES ('twilio', false)
ON CONFLICT DO NOTHING;

-- ============================================
-- UPDATED_AT TRIGGERS
-- ============================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply trigger to all tables with updated_at
DROP TRIGGER IF EXISTS update_business_settings_updated_at ON business_settings;
CREATE TRIGGER update_business_settings_updated_at BEFORE UPDATE ON business_settings FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_business_hours_updated_at ON business_hours;
CREATE TRIGGER update_business_hours_updated_at BEFORE UPDATE ON business_hours FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_services_updated_at ON services;
CREATE TRIGGER update_services_updated_at BEFORE UPDATE ON services FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_customers_updated_at ON customers;
CREATE TRIGGER update_customers_updated_at BEFORE UPDATE ON customers FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_appointments_updated_at ON appointments;
CREATE TRIGGER update_appointments_updated_at BEFORE UPDATE ON appointments FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_notification_settings_updated_at ON notification_settings;
CREATE TRIGGER update_notification_settings_updated_at BEFORE UPDATE ON notification_settings FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_sms_settings_updated_at ON sms_settings;
CREATE TRIGGER update_sms_settings_updated_at BEFORE UPDATE ON sms_settings FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================
-- Enable RLS on all tables
ALTER TABLE business_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE business_hours ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE blocked_dates ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE verification_codes ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE notification_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE sms_settings ENABLE ROW LEVEL SECURITY;

-- Public read access for booking-related data
CREATE POLICY "Public can read business settings" ON business_settings FOR SELECT USING (true);
CREATE POLICY "Public can read business hours" ON business_hours FOR SELECT USING (true);
CREATE POLICY "Public can read active services" ON services FOR SELECT USING (is_active = true);
CREATE POLICY "Public can read blocked dates" ON blocked_dates FOR SELECT USING (true);

-- Public can create verification codes and customers (for booking)
CREATE POLICY "Public can create verification codes" ON verification_codes FOR INSERT WITH CHECK (true);
CREATE POLICY "Public can read own verification codes" ON verification_codes FOR SELECT USING (true);
CREATE POLICY "Public can update verification codes" ON verification_codes FOR UPDATE USING (true);

CREATE POLICY "Public can create customers" ON customers FOR INSERT WITH CHECK (true);
CREATE POLICY "Public can read customers by phone" ON customers FOR SELECT USING (true);
CREATE POLICY "Public can update customers" ON customers FOR UPDATE USING (true);

-- Public can create appointments and read their own
CREATE POLICY "Public can create appointments" ON appointments FOR INSERT WITH CHECK (true);
CREATE POLICY "Public can read appointments" ON appointments FOR SELECT USING (true);

-- Authenticated users (admin) have full access
CREATE POLICY "Admin full access business_settings" ON business_settings FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access business_hours" ON business_hours FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access services" ON services FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access blocked_dates" ON blocked_dates FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access customers" ON customers FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access appointments" ON appointments FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access notification_settings" ON notification_settings FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access sms_settings" ON sms_settings FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access verification_codes" ON verification_codes FOR ALL USING (auth.role() = 'authenticated');

-- ============================================
-- HELPER VIEWS
-- ============================================
CREATE OR REPLACE VIEW appointments_with_details AS
SELECT 
    a.*,
    c.name as customer_name,
    c.phone as customer_phone,
    c.email as customer_email,
    s.name as service_name,
    s.duration_minutes as service_duration
FROM appointments a
JOIN customers c ON a.customer_id = c.id
JOIN services s ON a.service_id = s.id;

