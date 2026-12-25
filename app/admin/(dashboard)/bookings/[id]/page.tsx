import { Suspense } from "react";
import Link from "next/link";

import { ArrowLeft, CalendarDays, Clock, Loader2 } from "lucide-react";

import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/supabase/admin";
import type { Booking } from "@/types/booking";
import { z } from "zod";
import { createClient } from "@supabase/supabase-js";
import { ImageIcon, ExternalLink } from "lucide-react";
import BookingStatus from "@/app/components/admin/BookingStatus";

import { formatTime, formatAppointmentDate } from "@/lib/availability-utils";

interface BookingDetailsProps {
  params: Promise<{
    id: string;
  }>;
}

const statusStyles: Record<string, string> = {
  pending: "border-yellow-500/20 bg-yellow-500/10 text-yellow-400",

  confirmed: "border-blue-500/20 bg-blue-500/10 text-blue-400",

  completed: "border-green-500/20 bg-green-500/10 text-green-400",

  cancelled: "border-red-500/20 bg-red-500/10 text-red-400",
};

async function BookingDetails({ params }: BookingDetailsProps) {
  const { supabase } = await requireAdmin();

  const { id } = await params;

  if (!z.string().uuid().safeParse(id).success) {
    notFound();
  }

  const { data, error } = await supabase
    .from("bookings")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    return (
      <p role="alert" className="text-sm text-red-400">
        Unable to load this booking.
      </p>
    );
  }

  if (!data) {
    notFound();
  }

  const booking = data as Booking;
  let referenceImageUrl: string | null = null;

  if (booking.reference_image_path) {
    const storageClient = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SECRET_KEY!,
      {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
        },
      },
    );

    const { data: imageData } = await storageClient.storage
      .from("booking-references")
      .createSignedUrl(booking.reference_image_path, 600);

    referenceImageUrl = imageData?.signedUrl ?? null;
  }
  const appointmentDate = booking.appointment_start
    ? formatAppointmentDate(booking.appointment_start)
    : booking.preferred_date || "Not specified";

  const appointmentTime =
    booking.appointment_start && booking.appointment_end
      ? `${formatTime(booking.appointment_start)} – ${formatTime(
          booking.appointment_end,
        )}`
      : "Not assigned";

  const fields = [
    {
      label: "Full name",
      value: booking.full_name,
    },
    {
      label: "Email",
      value: booking.email,
    },
    {
      label: "Phone",
      value: booking.phone,
    },
    {
      label: "Tattoo style",
      value: booking.tattoo_style,
    },
    {
      label: "Body placement",
      value: booking.body_placement,
    },
    {
      label: "Tattoo size",
      value: booking.tattoo_size,
    },
    {
      label: "Request received",
      value: formatAppointmentDate(booking.created_at),
    },
    {
      label: "Request time (Darwin)",
      value: formatTime(booking.created_at),
    },
  ];

  return (
    <div className="mx-auto w-full min-w-0 space-y-6 md:max-w-none">
      {/* BACK BUTTON */}

      <Link
        href="/admin"
        className="inline-flex items-center gap-2 text-sm text-neutral-400 transition hover:text-gold"
      >
        <ArrowLeft size={17} />
        Back to appointments
      </Link>

      {/* BOOKING HEADER */}

      <div>
        <p className="text-xs font-medium uppercase tracking-widest text-gold">
          Booking details
        </p>

        <h1 className="mt-2 break-words font-display text-3xl md:text-4xl">
          {booking.full_name}
        </h1>

        <span
          className={`
            mt-3 inline-block rounded-full
            border px-3 py-1 text-xs
            font-medium capitalize
            ${
              statusStyles[booking.status] ??
              "border-white/10 bg-white/5 text-neutral-400"
            }
          `}
        >
          {booking.status}
        </span>
      </div>

      {/* APPOINTMENT SCHEDULE */}

      <div className="rounded-xl border border-gold/20 bg-gold/5 p-4 sm:p-6">
        <h2 className="mb-5 font-display text-xl md:text-2xl">
          Appointment schedule
        </h2>

        <div className="grid gap-5 sm:grid-cols-2">
          {/* DATE */}

          <div className="flex items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-gold/10">
              <CalendarDays size={20} className="text-gold" />
            </div>

            <div className="min-w-0">
              <p className="text-xs text-neutral-400 sm:text-sm">
                Appointment date
              </p>

              <p className="mt-1 break-words text-sm font-medium text-white md:text-base">
                {appointmentDate}
              </p>
            </div>
          </div>

          {/* TIME */}

          <div className="flex items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-gold/10">
              <Clock size={20} className="text-gold" />
            </div>

            <div className="min-w-0">
              <p className="text-xs text-neutral-400 sm:text-sm">
                Appointment time
              </p>

              <p className="mt-1 break-words text-sm font-medium text-white md:text-base">
                {appointmentTime}
              </p>

              <p className="mt-1 text-xs text-neutral-500">
                Darwin local time (ACST)
              </p>
            </div>
          </div>
        </div>

        {!booking.appointment_start && (
          <p className="mt-5 border-t border-white/10 pt-4 text-xs leading-relaxed text-neutral-400">
            This booking was created before appointment scheduling was
            introduced and does not have an assigned time slot.
          </p>
        )}
      </div>

      {/* CUSTOMER AND TATTOO DETAILS */}

      <div className="rounded-xl border border-white/10 bg-surface p-4 sm:p-6 md:p-7">
        <h2 className="mb-6 font-display text-xl md:text-2xl">
          Appointment information
        </h2>

        <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2 md:gap-y-7">
          {fields.map(({ label, value }) => (
            <div key={label} className="min-w-0">
              <p className="text-xs text-neutral-400 sm:text-sm">{label}</p>

              <p className="mt-1 break-words text-sm font-medium text-white md:text-base">
                {value || "Not provided"}
              </p>
            </div>
          ))}
        </div>

        {/* TATTOO DESCRIPTION */}

        <div className="mt-7 border-t border-white/10 pt-6">
          <p className="text-xs text-neutral-400 sm:text-sm">Tattoo idea</p>

          <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-relaxed text-white md:text-base">
            {booking.description || "Not provided"}
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-white/10 bg-surface p-4 sm:p-6 md:p-7">
        <div className="mb-5 flex items-center gap-3">
          <ImageIcon size={22} className="text-gold" />

          <h2 className="font-display text-xl md:text-2xl">Reference image</h2>
        </div>

        {referenceImageUrl ? (
          <div className="space-y-4">
            <div className="overflow-hidden rounded-lg border border-white/10 bg-dark">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={referenceImageUrl}
                alt="Customer tattoo reference"
                className="max-h-[500px] w-full object-contain"
              />
            </div>

            <a
              href={referenceImageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="
          inline-flex min-h-11 items-center
          justify-center gap-2 rounded-md
          border border-gold/30 px-4 py-3
          text-sm font-medium text-gold
          transition hover:bg-gold/10
        "
            >
              <ExternalLink size={16} />
              View full image
            </a>

            <p className="text-xs text-neutral-500">
              Reference image provided by the customer.
            </p>
          </div>
        ) : (
          <div className="rounded-lg border border-dashed border-white/10 bg-dark p-8 text-center">
            <ImageIcon size={28} className="mx-auto mb-3 text-neutral-600" />

            <p className="text-sm text-neutral-400">
              {booking.reference_image_path
                ? "Unable to load the reference image. Please refresh."
                : "No reference image provided."}
            </p>
          </div>
        )}
      </div>
      {/* UPDATE BOOKING STATUS */}

      <BookingStatus
        key={booking.id}
        bookingId={booking.id}
        currentStatus={booking.status}
      />
    </div>
  );
}

export default function BookingDetailPage(props: BookingDetailsProps) {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center gap-3 py-16 text-sm text-neutral-400">
          <Loader2 size={20} className="animate-spin text-gold" />
          Loading booking details...
        </div>
      }
    >
      <BookingDetails {...props} />
    </Suspense>
  );
}
