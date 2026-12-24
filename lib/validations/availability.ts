import { z } from "zod";

export const monthSchema = z
  .string()
  .regex(/^\d{4}-(0[1-9]|1[0-2])$/, "Invalid month");

export const availabilitySchema = z
  .object({
    dates: z
      .array(z.string().regex(/^\d{4}-\d{2}-\d{2}$/))
      .min(1, "Select at least one date")
      .max(31),

    startTime: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/),

    endTime: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/),

    duration: z.number().int().min(30).max(480),
  })
  .refine((data) => data.endTime > data.startTime, {
    message: "End time must be after start time",
    path: ["endTime"],
  });

export const availabilityStatusSchema = z.object({
  slotId: z.string().uuid(),
  available: z.boolean(),
});
