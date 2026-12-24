import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { slotBookingSchema } from "@/lib/validations/booking";

export async function POST(request: NextRequest) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = slotBookingSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0].message,
      },
      { status: 400 },
    );
  }

  const data = parsed.data;

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SECRET_KEY!,
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    },
  );

  const { error } = await supabase.from("bookings").insert({
    full_name: data.fullName,
    email: data.email || null,
    phone: data.phone || null,
    tattoo_style: data.style,
    body_placement: data.placement,
    tattoo_size: data.size,
    description: data.description,
    slot_id: data.slotId,
    status: "pending",
  });

  if (error) {
    if (
      error.code === "23505" ||
      error.code === "P0001" ||
      error.code === "23503"
    ) {
      return NextResponse.json(
        {
          error:
            "This appointment is no longer available. Please select another time.",
        },
        { status: 409 },
      );
    }

    console.error("Booking insertion failed:", error.code);

    return NextResponse.json(
      { error: "Unable to submit your appointment." },
      { status: 500 },
    );
  }

  return NextResponse.json({ success: true }, { status: 201 });
}
