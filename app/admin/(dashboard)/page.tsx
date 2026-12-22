import { Suspense } from "react";
import type { Metadata } from "next";
import { CalendarDays } from "lucide-react";
import { requireAdmin } from "@/lib/supabase/admin";
import BookingList from "@/app/components/admin/BookingList";
import type { Booking } from "@/types/booking";
import { redirect } from "next/navigation";
import { z } from "zod";

export const metadata: Metadata = {
  title: "Appointments",
  robots: {
    index: false,
    follow: false,
  },
};

interface AdminPageProps {
  searchParams: Promise<{
    search?: string;
    date?: string;
    page?: string;
  }>;
}

const PAGE_SIZE = 20;

async function Appointments({
  searchParams,
}: AdminPageProps) {

  const { supabase } = await requireAdmin();

  const params = await searchParams;

  const search =
    typeof params.search === "string"
      ? params.search.trim().slice(0, 100)
      : "";

  const parsedDate = z.string().date().safeParse(params.date);

  const date = parsedDate.success
    ? parsedDate.data
    : "";

  const requestedPage = Number(params.page);

  const page =
    Number.isSafeInteger(requestedPage) && requestedPage > 0
      ? Math.min(requestedPage, 100000)
      : 1;

  let query = supabase
    .from("bookings")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false })
    .order("id", { ascending: false });

  if (search) {
    query = query.ilike("full_name", `%${search}%`);
  }

  if (date) {
    query = query.eq("preferred_date", date);
  }

  const from = (page - 1) * PAGE_SIZE;

  const { data, count, error } = await query.range(
    from,
    from + PAGE_SIZE - 1
  );

  if (error) {
    return (
      <p role="alert" className="text-sm text-red-400">
        Unable to load appointments. Please try again.
      </p>
    );
  }

  const total = count ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  if (page > totalPages) {
    const queryParams = new URLSearchParams({
      page: String(totalPages),
    });

    if (search) queryParams.set("search", search);
    if (date) queryParams.set("date", date);

    redirect(`/admin?${queryParams.toString()}`);
  }

  const bookings = (data ?? []) as Booking[];

  return (
    <div className="space-y-6">

      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
          Admin Dashboard
        </p>

        <h1 className="mt-2 font-display text-4xl md:text-5xl">
          Appointments
        </h1>

        <p className="mt-2 text-sm text-neutral-400">
          View and review your tattoo booking requests.
        </p>
      </div>

      {/* Booking Count */}
      <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-surface p-5">

        <div className="flex size-12 items-center justify-center rounded-lg bg-gold/10 text-gold">
          <CalendarDays size={24} />
        </div>

        <div>
          <p className="text-sm text-neutral-400">
            {search || date
              ? "Matching appointments"
              : "Total booking requests"}
          </p>

          <p className="text-3xl font-bold text-white">
            {total}
          </p>
        </div>

      </div>

      <BookingList
        bookings={bookings}
        search={search}
        date={date}
        page={page}
        totalPages={totalPages}
      />

    </div>
  );
}

export default function AdminPage(props: AdminPageProps) {
  return (
    <Suspense
      fallback={
        <p className="text-sm text-neutral-400">
          Loading appointments...
        </p>
      }
    >
      <Appointments {...props} />
    </Suspense>
  );
}