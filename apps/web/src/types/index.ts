export interface Business {
  id: string;
  subdomain: string;
  name: string;
  config: BusinessConfig;
  created_at: string;
}

export interface BusinessConfig {
  name: string;
  logo_url?: string;
  primary_color: string;
  secondary_color: string;
  whatsapp_number: string;
  address: string;
  city: string;
  email?: string;
  subdomain: string;
  description: string;
  currency: string;
  timezone: string;
  google_calendar_id?: string;
}

export interface Service {
  id: string;
  business_id: string;
  name: string;
  description?: string;
  price: number;
  duration_min: number;
  category?: string;
  is_active: boolean;
  created_at: string;
}

export interface Booking {
  id: string;
  business_id: string;
  service_id: string;
  customer_name: string;
  customer_phone: string;
  booking_datetime: string;
  status: "pending" | "confirmed" | "cancelled" | "completed";
  google_calendar_event_id?: string;
  created_at: string;
}

export interface AdminUser {
  id: string;
  business_id: string;
  email: string;
  password_hash: string;
  role: "owner" | "staff";
  created_at: string;
}

export interface BusinessHours {
  id: string;
  business_id: string;
  day_of_week: number; // 0 = Sunday, 1 = Monday, etc.
  open_time: string; // HH:MM
  close_time: string; // HH:MM
  is_closed: boolean;
}

export interface BusinessContext {
  business: Business;
  config: BusinessConfig;
}
