import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { slotBookingSchema } from "@/lib/validations/booking";

const BUCKET_NAME = "booking-references";
const MAX_FILE_SIZE = 4 * 1024 * 1024;

async function detectImageType(file: File) {
  const bytes = new Uint8Array(await file.slice(0, 12).arrayBuffer());

  // JPEG

  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return {
      extension: "jpg",
      contentType: "image/jpeg",
    };
  }

  // PNG

  if (
    [137, 80, 78, 71, 13, 10, 26, 10].every(
      (value, index) => bytes[index] === value,
    )
  ) {
    return {
      extension: "png",
      contentType: "image/png",
    };
  }

  // WEBP

  if (
    String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" &&
    String.fromCharCode(...bytes.slice(8, 12)) === "WEBP"
  ) {
    return {
      extension: "webp",
      contentType: "image/webp",
    };
  }

  return null;
}

export async function POST(request: NextRequest) {
  let form: FormData;

  // READ MULTIPART FORM DATA

  try {
    form = await request.formData();
  } catch {
    return NextResponse.json(
      { error: "Invalid booking form." },
      { status: 400 },
    );
  }

  const get = (name: string) => String(form.get(name) ?? "").trim();

  // VALIDATE BOOKING INFORMATION

  const parsed = slotBookingSchema.safeParse({
    fullName: get("fullName"),
    email: get("email"),
    phone: get("phone"),
    style: get("style"),
    placement: get("placement"),
    size: get("size"),
    description: get("description"),
    slotId: get("slotId"),
  });

  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0].message,
      },
      { status: 400 },
    );
  }

  const data = parsed.data;

  // CREATE SERVER SUPABASE CLIENT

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

  let referenceImagePath: string | null = null;

  const referenceImage = form.get("referenceImage");

  // UPLOAD REFERENCE IMAGE IF PROVIDED

  if (referenceImage instanceof File && referenceImage.size > 0) {
    if (referenceImage.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        {
          error: "Reference image must be smaller than 4 MB.",
        },
        { status: 400 },
      );
    }

    const imageType = await detectImageType(referenceImage);

    if (
      !imageType ||
      (referenceImage.type && referenceImage.type !== imageType.contentType)
    ) {
      return NextResponse.json(
        {
          error: "Only valid JPG, PNG and WEBP images are supported.",
        },
        { status: 400 },
      );
    }

    const fileName = `${crypto.randomUUID()}.${imageType.extension}`;

    referenceImagePath = `references/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(referenceImagePath, referenceImage, {
        contentType: imageType.contentType,
        upsert: false,
      });

    if (uploadError) {
      console.error("Reference image upload failed.");

      return NextResponse.json(
        {
          error: "Unable to upload your reference image.",
        },
        { status: 500 },
      );
    }
  }

  // SAVE APPOINTMENT IN DATABASE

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
    reference_image_path: referenceImagePath,
  });

  // HANDLE BOOKING FAILURE

  if (error) {
    // Remove uploaded images after a confirmed database rejection.
    // Do not delete after an ambiguous network failure.

    if (referenceImagePath && /^[A-Z0-9]{5}$/.test(error.code ?? "")) {
      const { error: cleanupError } = await supabase.storage
        .from(BUCKET_NAME)
        .remove([referenceImagePath]);

      if (cleanupError) {
        console.error("Reference image cleanup failed.");
      }
    }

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
      {
        error: "Unable to submit your appointment.",
      },
      { status: 500 },
    );
  }

  return NextResponse.json(
    {
      success: true,
    },
    { status: 201 },
  );
}
