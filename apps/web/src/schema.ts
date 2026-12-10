import { integer, real, text, sqliteTable } from "drizzle-orm/sqlite-core";

export const businesses = sqliteTable("businesses", {
  id: text("id").primaryKey(),
  subdomain: text("subdomain").notNull().unique(),
  name: text("name").notNull(),
  config_json: text("config_json").notNull(),
  created_at: text("created_at").notNull(),
});

export const services = sqliteTable("services", {
  id: text("id").primaryKey(),
  business_id: text("business_id").notNull(),
  name: text("name").notNull(),
  description: text("description"),
  price: real("price").notNull(),
  duration_min: integer("duration_min").notNull(),
  category: text("category"),
  is_active: integer("is_active", { mode: "boolean" }).notNull().default(true),
  created_at: text("created_at").notNull(),
});

export const bookings = sqliteTable("bookings", {
  id: text("id").primaryKey(),
  business_id: text("business_id").notNull(),
  service_id: text("service_id").notNull(),
  customer_name: text("customer_name").notNull(),
  customer_phone: text("customer_phone").notNull(),
  booking_datetime: text("booking_datetime").notNull(),
  status: text("status", { enum: ["pending", "confirmed", "cancelled", "completed"] }).notNull().default("pending"),
  google_calendar_event_id: text("google_calendar_event_id"),
  created_at: text("created_at").notNull(),
});

export const admin_users = sqliteTable("admin_users", {
  id: text("id").primaryKey(),
  business_id: text("business_id").notNull(),
  email: text("email").notNull(),
  password_hash: text("password_hash").notNull(),
  role: text("role", { enum: ["owner", "staff"] }).notNull().default("staff"),
  created_at: text("created_at").notNull(),
});

export const business_hours = sqliteTable("business_hours", {
  id: text("id").primaryKey(),
  business_id: text("business_id").notNull(),
  day_of_week: integer("day_of_week").notNull(),
  open_time: text("open_time").notNull(),
  close_time: text("close_time").notNull(),
  is_closed: integer("is_closed", { mode: "boolean" }).notNull().default(false),
});
