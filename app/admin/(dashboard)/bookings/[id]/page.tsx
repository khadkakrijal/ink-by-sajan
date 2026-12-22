import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/supabase/admin";
import type { Booking } from "@/types/booking";
import { z } from "zod";
import BookingStatus from "@/app/components/admin/BookingStatus";

interface BookingDetailsProps {
  params: Promise<{
    id: string;
  }>;
}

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
      <p role="alert" className="text-red-400">
        Unable to load this booking.
      </p>
    );
  }

  if (!data) {
    notFound();
  }

  const booking = data as Booking;

  const fields = [
    { label: "Full name", value: booking.full_name },
    { label: "Email", value: booking.email },
    { label: "Phone", value: booking.phone },
    { label: "Tattoo style", value: booking.tattoo_style },
    { label: "Body placement", value: booking.body_placement },
    { label: "Tattoo size", value: booking.tattoo_size },
    { label: "Preferred date", value: booking.preferred_date },
    { label: "Request received (UTC)", value: booking.created_at.slice(0, 10) },
  ];

  return (
    <div className="mx-auto w-full space-y-6 md:max-w-none">
      <Link
        href="/admin"
        className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-gold"
      >
        <ArrowLeft size={18} />
        Back to appointments
      </Link>

      <div>
        <p className="text-xs uppercase tracking-widest text-gold">
          Booking Details
        </p>

        <h1 className="mt-2 font-display text-4xl">{booking.full_name}</h1>

        <span className="mt-3 inline-block rounded-full border border-gold/20 bg-gold/10 px-3 py-1 text-xs capitalize text-gold">
          {booking.status}
        </span>
      </div>

      {/* Customer and Tattoo Details */}
      <div className="rounded-xl border border-white/10 bg-surface p-5 md:p-7">
        <h2 className="mb-6 font-display text-2xl">Appointment information</h2>

        <div className="grid gap-5 sm:grid-cols-2">
          {fields.map(({ label, value }) => (
            <div key={label}>
              <p className="text-sm text-neutral-400">{label}</p>

              <p className="mt-1 break-words font-medium text-white">
                {value || "Not provided"}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-7 border-t border-white/10 pt-6">
          <p className="text-sm text-neutral-400">Tattoo idea</p>

          <p className="mt-3 whitespace-pre-wrap break-words leading-relaxed text-white">
            {booking.description}
          </p>
        </div>
      </div>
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
      fallback={<p className="text-neutral-400">Loading booking details...</p>}
    >
      <BookingDetails {...props} />
    </Suspense>
  );
}
