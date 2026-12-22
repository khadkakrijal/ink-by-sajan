import Link from "next/link";
import { CalendarX, Search } from "lucide-react";
import BookingCard from "./BookingCard";
import type { Booking } from "@/types/booking";

interface BookingListProps {
  bookings: Booking[];
  search: string;
  date: string;
  page: number;
  totalPages: number;
}

export default function BookingList({
  bookings,
  search,
  date,
  page,
  totalPages,
}: BookingListProps) {

  function pageHref(pageNumber: number) {
    const params = new URLSearchParams();

    if (search) params.set("search", search);
    if (date) params.set("date", date);

    params.set("page", String(pageNumber));

    return `/admin?${params.toString()}`;
  }

  return (
    <div className="space-y-5">

      {/* Search and Filter */}
      <form
        action="/admin"
        method="GET"
        className="grid gap-3 sm:grid-cols-[1fr_180px_auto]"
      >
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-3.5 text-neutral-500"
          />

          <input
            name="search"
            defaultValue={search}
            placeholder="Search customers..."
            aria-label="Search customers"
            className="w-full rounded-lg border border-white/10 bg-surface py-3 pl-10 pr-4 text-base outline-none focus:border-gold"
          />
        </div>

        <input
          name="date"
          type="date"
          defaultValue={date}
          aria-label="Filter by preferred date"
          className="min-w-0 rounded-lg border border-white/10 bg-surface px-3 py-3 text-base outline-none focus:border-gold"
        />

        <button
          type="submit"
          className="rounded-lg bg-gold px-5 py-3 text-sm font-semibold text-black hover:bg-gold-light"
        >
          Filter
        </button>

      </form>

      {(search || date) && (
        <Link
          href="/admin"
          className="inline-block text-sm text-gold hover:underline"
        >
          Clear filters
        </Link>
      )}

      {/* Appointment List */}
      {bookings.length > 0 ? (
        <div className="space-y-3">
          {bookings.map((booking) => (
            <BookingCard
              key={booking.id}
              booking={booking}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-white/10 bg-surface px-5 py-14 text-center">
          <CalendarX
            size={38}
            className="mx-auto text-neutral-500"
          />

          <h3 className="mt-4 font-medium">
            No appointments found
          </h3>

          <p className="mt-2 text-sm text-neutral-400">
            {search || date
              ? "Try changing your search or date filter."
              : "New booking requests will appear here."}
          </p>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between gap-3">

          {page > 1 ? (
            <Link
              href={pageHref(page - 1)}
              className="rounded-md border border-white/10 px-4 py-2 text-sm"
            >
              Previous
            </Link>
          ) : (
            <span />
          )}

          <span className="text-xs text-neutral-400">
            Page {page} of {totalPages}
          </span>

          {page < totalPages ? (
            <Link
              href={pageHref(page + 1)}
              className="rounded-md border border-white/10 px-4 py-2 text-sm"
            >
              Next
            </Link>
          ) : (
            <span />
          )}

        </div>
      )}

    </div>
  );
}