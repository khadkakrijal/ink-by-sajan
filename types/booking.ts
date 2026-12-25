export type BookingStatus = "pending" | "confirmed" | "completed" | "cancelled";

export interface Booking {
  id: string;
  full_name: string;
  email: string | null;
  phone: string | null;
  tattoo_style: string;
  body_placement: string | null;
  tattoo_size: string | null;
  description: string;
  preferred_date: string | null;
  status: BookingStatus;
  created_at: string;
  slot_id?: string | null;
  appointment_start?: string | null;
  appointment_end?: string | null;
  reference_image_path?: string | null;
}
