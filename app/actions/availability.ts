"use server";

import { createClient } from "@/lib/supabase/server";

import {
  availabilitySchema,
  availabilityStatusSchema,
  monthSchema,
} from "@/lib/validations/availability";

import type {
  AdminAvailabilitySlot,
  AvailabilityInput,
} from "@/types/availability";

export async function getAdminAvailability(month: string) {
  const parsed = monthSchema.safeParse(month);

  if (!parsed.success) {
    return {
      slots: [],
      error: "Invalid month.",
    };
  }

  const supabase = await createClient();

  const { data, error } = await supabase.rpc("get_admin_slots", {
    p_month: `${parsed.data}-01`,
  });

  if (error) {
    return {
      slots: [],
      error: "Unable to load availability.",
    };
  }

  return {
    slots: (data ?? []) as AdminAvailabilitySlot[],
    error: null,
  };
}

export async function publishAvailability(input: AvailabilityInput) {
  const parsed = availabilitySchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0].message,
    };
  }

  const supabase = await createClient();

  const { data, error } = await supabase.rpc("publish_availability", {
    p_dates: parsed.data.dates,
    p_start: parsed.data.startTime,
    p_end: parsed.data.endTime,
    p_duration: parsed.data.duration,
  });

  if (error) {
    return {
      success: false,
      message:
        error.code === "23P01"
          ? "Some selected times overlap existing slots. Disable the conflicting slots first."
          : "Unable to publish availability. Check the dates and working hours.",
    };
  }

  return {
    success: true,
    message: `${data} appointment slots published successfully.`,
  };
}

export async function updateAvailabilityStatus(
  slotId: string,
  available: boolean,
) {
  const parsed = availabilityStatusSchema.safeParse({
    slotId,
    available,
  });

  if (!parsed.success) {
    return {
      success: false,
      message: "Invalid appointment slot.",
    };
  }

  const supabase = await createClient();

  const { error } = await supabase.rpc("set_availability", {
    p_slot_id: parsed.data.slotId,
    p_available: parsed.data.available,
  });

  if (error) {
    return {
      success: false,
      message: "Unable to change a reserved, past or overlapping slot.",
    };
  }

  return {
    success: true,
    message: available
      ? "Appointment slot enabled."
      : "Appointment slot disabled.",
  };
}
