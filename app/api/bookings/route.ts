import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { bookingSchema } from "@/lib/validations/booking";

export async function POST(request: Request) {
  try {
    const rawBody = await request.text();

    if (rawBody.length > 16000) {
      return NextResponse.json(
        { error: "Booking request is too large." },
        { status: 413 }
      );
    }

    let body: unknown;

    try {
      body = JSON.parse(rawBody);
    } catch {
      return NextResponse.json(
        { error: "Invalid booking request." },
        { status: 400 }
      );
    }

    const result = bookingSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          error:
            result.error.issues[0]?.message ||
            "Please check your booking details.",
        },
        { status: 400 }
      );
    }

    const secretKey = process.env.SUPABASE_SECRET_KEY;

    if (!secretKey) {
      return NextResponse.json(
        { error: "Booking service is unavailable." },
        { status: 503 }
      );
    }

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      secretKey,
      {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
        },
      }
    );

    const booking = result.data;

    const { error } = await supabase
      .from("bookings")
      .insert({
        full_name: booking.full_name,
        email: booking.email || null,
        phone: booking.phone || null,
        tattoo_style: booking.tattoo_style,
        body_placement: booking.body_placement || null,
        tattoo_size: booking.tattoo_size || null,
        preferred_date: booking.preferred_date || null,
        description: booking.description,
      });

    if (error) {
      console.error("Booking insert failed:", error.code);

      return NextResponse.json(
        { error: "Unable to submit booking. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Your booking request has been received.",
      },
      { status: 201 }
    );

  } catch {
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}