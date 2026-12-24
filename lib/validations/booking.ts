import { z } from "zod";

export const slotBookingSchema = z
  .object({
    fullName: z.string().trim().min(2).max(100),

    email: z
      .string()
      .trim()
      .max(200)
      .refine(
        (value) => value === "" || z.string().email().safeParse(value).success,
        "Enter a valid email address",
      ),

    phone: z.string().trim().max(40),

    style: z.string().trim().min(1).max(100),

    placement: z.string().trim().min(1).max(100),

    size: z.string().trim().min(1).max(80),

    description: z.string().trim().min(5).max(2000),

    slotId: z.string().uuid(),
  })
  .refine((data) => Boolean(data.email || data.phone), {
    message: "Please provide an email or phone number",
    path: ["email"],
  });
