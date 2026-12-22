"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/supabase/admin";
import { z } from "zod";

const statusSchema = z.enum([
  "pending",
  "confirmed",
  "completed",
  "cancelled",
]);

export async function updateBookingStatus(
  bookingId: string,
  status: string
) {
  // Verify administrator access
  const { supabase } = await requireAdmin();

  // Validate booking ID and status
  const validId = z.string().uuid().safeParse(bookingId);
  const validStatus = statusSchema.safeParse(status);

  if (!validId.success || !validStatus.success) {
    return {
      success: false,
      message: "Invalid booking ID or status.",
    };
  }

  // Update booking
  const { data, error } = await supabase
    .from("bookings")
    .update({
      status: validStatus.data,
    })
    .eq("id", validId.data)
    .select("id, status")
    .maybeSingle();

  if (error || !data) {
    return {
      success: false,
      message: "Unable to update booking status.",
    };
  }

  // Refresh appointment list and booking details
  revalidatePath("/admin");
  revalidatePath(`/admin/bookings/${validId.data}`);

  return {
    success: true,
    message: "Booking status updated successfully.",
  };
}