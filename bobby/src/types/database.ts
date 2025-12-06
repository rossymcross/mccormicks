export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      business_settings: {
        Row: {
          id: string;
          business_name: string;
          timezone: string;
          min_booking_notice_hours: number;
          max_booking_advance_days: number;
          slot_duration_minutes: number;
          buffer_minutes: number;
          require_vehicle_details: boolean;
          cancellation_notice_hours: number;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['business_settings']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['business_settings']['Insert']>;
      };
      business_hours: {
        Row: {
          id: string;
          day_of_week: number;
          is_open: boolean;
          open_time: string | null;
          close_time: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['business_hours']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['business_hours']['Insert']>;
      };
      services: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          duration_minutes: number;
          is_active: boolean;
          display_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['services']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['services']['Insert']>;
      };
      blocked_dates: {
        Row: {
          id: string;
          date: string;
          start_time: string | null;
          end_time: string | null;
          reason: string | null;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['blocked_dates']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['blocked_dates']['Insert']>;
      };
      customers: {
        Row: {
          id: string;
          phone: string;
          name: string;
          email: string | null;
          vehicle_registration: string | null;
          vehicle_make: string | null;
          vehicle_model: string | null;
          notes: string | null;
          is_verified: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['customers']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['customers']['Insert']>;
      };
      verification_codes: {
        Row: {
          id: string;
          phone: string;
          code: string;
          expires_at: string;
          attempts: number;
          is_used: boolean;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['verification_codes']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['verification_codes']['Insert']>;
      };
      appointments: {
        Row: {
          id: string;
          customer_id: string;
          service_id: string;
          date: string;
          start_time: string;
          end_time: string;
          status: 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'no_show';
          notes: string | null;
          admin_notes: string | null;
          vehicle_registration: string | null;
          vehicle_make: string | null;
          vehicle_model: string | null;
          reminder_sent: boolean;
          created_at: string;
          updated_at: string;
          cancelled_at: string | null;
          cancellation_reason: string | null;
        };
        Insert: Omit<Database['public']['Tables']['appointments']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['appointments']['Insert']>;
      };
      notification_settings: {
        Row: {
          id: string;
          type: string;
          enabled: boolean;
          sms_enabled: boolean;
          email_enabled: boolean;
          template: string;
          timing_hours: number | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['notification_settings']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['notification_settings']['Insert']>;
      };
      sms_settings: {
        Row: {
          id: string;
          provider: string;
          account_sid: string | null;
          auth_token: string | null;
          from_number: string | null;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['sms_settings']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['sms_settings']['Insert']>;
      };
    };
  };
}

// Helper types
export type BusinessSettings = Database['public']['Tables']['business_settings']['Row'];
export type BusinessHours = Database['public']['Tables']['business_hours']['Row'];
export type Service = Database['public']['Tables']['services']['Row'];
export type BlockedDate = Database['public']['Tables']['blocked_dates']['Row'];
export type Customer = Database['public']['Tables']['customers']['Row'];
export type Appointment = Database['public']['Tables']['appointments']['Row'];
export type NotificationSetting = Database['public']['Tables']['notification_settings']['Row'];
export type SmsSettings = Database['public']['Tables']['sms_settings']['Row'];

// Extended types with relations
export type AppointmentWithDetails = Appointment & {
  customer: Customer;
  service: Service;
};

