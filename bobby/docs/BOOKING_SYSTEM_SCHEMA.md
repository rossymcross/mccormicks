# B W Motors - Booking System Database Schema

## Overview

A fully customizable appointment booking system with:
- Customer-facing slot selection and phone verification
- Admin dashboard for complete configuration
- SMS notifications via Twilio

---

## Database Tables

### 1. `business_settings`
General business configuration.

| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| business_name | text | "B W Motors" |
| timezone | text | "Europe/London" |
| min_booking_notice_hours | int | Minimum hours before appointment (e.g., 24) |
| max_booking_advance_days | int | How far ahead can book (e.g., 28) |
| slot_duration_minutes | int | Default slot length (e.g., 60) |
| buffer_minutes | int | Gap between appointments (e.g., 15) |
| require_vehicle_details | boolean | Ask for vehicle info |
| cancellation_notice_hours | int | Required notice for cancellation |
| created_at | timestamp | |
| updated_at | timestamp | |

### 2. `business_hours`
Operating hours for each day.

| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| day_of_week | int | 0=Sunday, 1=Monday, ..., 6=Saturday |
| is_open | boolean | Whether business is open |
| open_time | time | Opening time (e.g., "08:00") |
| close_time | time | Closing time (e.g., "18:00") |
| created_at | timestamp | |
| updated_at | timestamp | |

### 3. `services`
Service types offered.

| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| name | text | "Full Service", "MOT Prep", etc. |
| description | text | Service description |
| duration_minutes | int | How long it takes |
| is_active | boolean | Available for booking |
| display_order | int | Sort order in UI |
| created_at | timestamp | |
| updated_at | timestamp | |

### 4. `blocked_dates`
Holidays, time off, special closures.

| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| date | date | The blocked date |
| start_time | time | NULL = all day, or specific start |
| end_time | time | NULL = all day, or specific end |
| reason | text | "Bank Holiday", "Annual Leave", etc. |
| created_at | timestamp | |

### 5. `customers`
Customer records.

| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| phone | text | Mobile number (unique) |
| name | text | Customer name |
| email | text | Optional email |
| vehicle_registration | text | Optional |
| vehicle_make | text | Optional |
| vehicle_model | text | Optional |
| notes | text | Admin notes about customer |
| is_verified | boolean | Phone verified |
| created_at | timestamp | |
| updated_at | timestamp | |

### 6. `verification_codes`
SMS verification codes.

| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| phone | text | Mobile number |
| code | text | 6-digit code |
| expires_at | timestamp | Expiry time |
| attempts | int | Failed attempts count |
| is_used | boolean | Already used |
| created_at | timestamp | |

### 7. `appointments`
Booked appointments.

| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| customer_id | uuid | FK to customers |
| service_id | uuid | FK to services |
| date | date | Appointment date |
| start_time | time | Start time |
| end_time | time | End time |
| status | text | "pending", "confirmed", "completed", "cancelled", "no_show" |
| notes | text | Customer notes/requests |
| admin_notes | text | Internal notes |
| vehicle_registration | text | For this appointment |
| vehicle_make | text | |
| vehicle_model | text | |
| reminder_sent | boolean | 24hr reminder sent |
| created_at | timestamp | |
| updated_at | timestamp | |
| cancelled_at | timestamp | If cancelled |
| cancellation_reason | text | |

### 8. `admin_users`
Admin authentication.

| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| email | text | Login email |
| password_hash | text | Hashed password |
| name | text | Display name |
| is_active | boolean | Account active |
| last_login | timestamp | |
| created_at | timestamp | |

### 9. `notification_settings`
Notification configuration.

| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| type | text | "booking_confirmation", "booking_reminder", "admin_new_booking", etc. |
| enabled | boolean | Is this notification active |
| sms_enabled | boolean | Send via SMS |
| email_enabled | boolean | Send via email |
| template | text | Message template with {{variables}} |
| timing_hours | int | For reminders, hours before |
| created_at | timestamp | |
| updated_at | timestamp | |

### 10. `sms_settings`
Twilio/SMS configuration.

| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| provider | text | "twilio" |
| account_sid | text | Encrypted |
| auth_token | text | Encrypted |
| from_number | text | Twilio phone number |
| is_active | boolean | SMS enabled |
| created_at | timestamp | |
| updated_at | timestamp | |

---

## Customer Booking Flow

```
1. Customer clicks "Book Appointment"
   ↓
2. Select Service Type
   ↓
3. Select Date (calendar shows available dates)
   ↓
4. Select Time Slot (shows available slots for that date)
   ↓
5. Enter Details:
   - Name
   - Mobile Phone
   - Vehicle details (if required)
   - Notes
   ↓
6. SMS Verification:
   - Send 6-digit code to phone
   - Customer enters code
   - 3 attempts max, 10 min expiry
   ↓
7. Booking Confirmed:
   - Show confirmation
   - Send confirmation SMS
   - Notify admin
```

---

## Admin Dashboard Sections

### 1. Dashboard
- Today's appointments
- Upcoming appointments
- Quick stats

### 2. Calendar View
- Month/week/day views
- Click to view/edit appointments
- Drag to reschedule

### 3. Appointments
- List all appointments
- Filter by status/date/customer
- Add manual bookings
- Edit/cancel appointments

### 4. Customers
- Customer list
- Search by name/phone
- View booking history
- Add notes

### 5. Settings
- **Business Hours**: Set hours for each day
- **Services**: Add/edit service types
- **Blocked Dates**: Set holidays/closures
- **Booking Rules**: Min notice, max advance, etc.
- **Notifications**: Enable/disable, edit templates
- **SMS Settings**: Twilio configuration

### 6. Account
- Change password
- Logout

---

## API Endpoints (Supabase Edge Functions)

### Public (Customer)
- `GET /api/services` - List active services
- `GET /api/available-slots?date=X&service_id=Y` - Get available slots
- `POST /api/send-verification` - Send SMS code
- `POST /api/verify-code` - Verify SMS code
- `POST /api/book-appointment` - Create booking

### Admin (Authenticated)
- `GET /api/admin/appointments` - List appointments
- `POST /api/admin/appointments` - Create appointment
- `PATCH /api/admin/appointments/:id` - Update appointment
- `GET /api/admin/settings` - Get all settings
- `PATCH /api/admin/settings` - Update settings
- ... etc.

---

## Tech Stack

- **Frontend**: React + TypeScript (existing)
- **Database**: Supabase PostgreSQL
- **Auth**: Supabase Auth (for admin)
- **SMS**: Twilio
- **Edge Functions**: Supabase Edge Functions (Deno)

---

## Environment Variables Needed

```
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_PHONE_NUMBER=
```

