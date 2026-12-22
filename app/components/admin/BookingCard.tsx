import Link from "next/link";
import {
  CalendarDays,
  ChevronRight,
  UserRound,
} from "lucide-react";
import type { Booking } from "@/types/booking";

const statusColors = {
  pending: "border-yellow-500/20 bg-yellow-500/10 text-yellow-400",
  confirmed: "border-green-500/20 bg-green-500/10 text-green-400",
  completed: "border-blue-500/20 bg-blue-500/10 text-blue-400",
  cancelled: "border-red-500/20 bg-red-500/10 text-red-400",
};

export default function BookingCard({
  booking,
}: {
  booking: Booking;
}) {
  return (
    <Link
      href={`/admin/bookings/${booking.id}`}
      className="flex items-center gap-3 rounded-xl border border-white/10 bg-surface p-4 transition hover:border-gold/50 md:p-5"
    >
      <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold">
        <UserRound size={21} />
      </div>

      <div className="min-w-0 flex-1">

        <h3 className="truncate text-base font-semibold text-white">
          {booking.full_name}
        </h3>

        <p className="mt-1 text-sm text-neutral-400">
          {booking.tattoo_style}
        </p>

        <div className="mt-2 flex items-center gap-2 text-xs text-neutral-400">
          <CalendarDays size={14} />

          {booking.preferred_date || "Flexible date"}
        </div>

      </div>

      <span
        className={`shrink-0 rounded-full border px-2.5 py-1 text-xs capitalize ${statusColors[booking.status]}`}
      >
        {booking.status}
      </span>

      <ChevronRight
        size={18}
        className="hidden shrink-0 text-neutral-500 sm:block"
      />
    </Link>
  );
}