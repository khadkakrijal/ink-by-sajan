import { z } from "zod";

export const bookingSchema = z
  .object({
    full_name: z.string().trim().min(1).max(100),

    email: z.union([
      z.string().trim().email().max(200),
      z.literal(""),
    ]),

    phone: z.string().trim().max(40),

    tattoo_style: z.enum([
      "Fine line",
      "Lettering",
      "Blackwork",
      "Geometric",
      "Custom art",
      "Not sure yet",
    ]),

    body_placement: z.string().trim().max(100),

    tattoo_size: z.string().trim().max(80),

    preferred_date: z.union([
      z.string().date(),
      z.literal(""),
    ]),

    description: z.string().trim().min(1).max(2000),
  })
  .strict()
  .refine(
    (data) => Boolean(data.email || data.phone),
    {
      message: "Please provide an email address or phone number.",
      path: ["email"],
    }
  );