"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { updateBookingStatus } from "@/app/actions/bookings";
import type { BookingStatus as Status } from "@/types/booking";

interface BookingStatusProps {
  bookingId: string;
  currentStatus: Status;
}

const statuses: Status[] = [
  "pending",
  "confirmed",
  "completed",
  "cancelled",
];

const statusColors = {
  pending: "bg-yellow-500/10 text-yellow-400",
  confirmed: "bg-green-500/10 text-green-400",
  completed: "bg-blue-500/10 text-blue-400",
  cancelled: "bg-red-500/10 text-red-400",
};

export default function BookingStatus({
  bookingId,
  currentStatus,
}: BookingStatusProps) {
  const [status, setStatus] = useState<Status>(currentStatus);
  const [savedStatus, setSavedStatus] =
    useState<Status>(currentStatus);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleUpdate() {
    if (status === savedStatus || loading) return;

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const result = await updateBookingStatus(
        bookingId,
        status
      );

      if (!result.success) {
        setError(result.message);
        return;
      }

      setSavedStatus(status);
      setSuccess(result.message);

    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-xl border border-white/10 bg-surface p-5 md:p-7">

      <h2 className="font-display text-2xl text-white">
        Booking status
      </h2>

      {/* Current Status */}
      <div className="my-5 flex items-center justify-between gap-3">

        <span className="text-sm text-neutral-400">
          Current status
        </span>

        <span
          className={`rounded-full px-3 py-1.5 text-xs font-medium capitalize ${statusColors[savedStatus]}`}
        >
          {savedStatus}
        </span>

      </div>

      <div className="border-t border-white/10 pt-5">

        <label
          htmlFor="booking-status"
          className="mb-2 block text-sm text-neutral-300"
        >
          Update status
        </label>

        <select
          id="booking-status"
          value={status}
          disabled={loading}
          onChange={(event) => {
            setStatus(event.target.value as Status);
            setSuccess("");
            setError("");
          }}
          className="w-full rounded-lg border border-white/15 bg-dark px-4 py-3 text-base capitalize text-white outline-none focus:border-gold"
        >
          {statuses.map((item) => (
            <option key={item} value={item}>
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </option>
          ))}
        </select>

        {/* Error Feedback */}
        {error && (
          <p
            role="alert"
            className="mt-3 rounded-lg bg-red-500/10 p-3 text-sm text-red-400"
          >
            {error}
          </p>
        )}

        {/* Success Feedback */}
        {success && (
          <div
            role="status"
            className="mt-3 flex items-center gap-2 rounded-lg bg-green-500/10 p-3 text-sm text-green-400"
          >
            <CheckCircle2 size={18} />
            {success}
          </div>
        )}

        {/* Save Button */}
        <button
          type="button"
          disabled={loading || status === savedStatus}
          onClick={handleUpdate}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-gold px-5 py-3.5 text-sm font-semibold text-black transition hover:bg-gold-light disabled:cursor-not-allowed disabled:opacity-40"
        >
          {loading && (
            <Loader2 size={18} className="animate-spin" />
          )}

          {loading ? "Saving..." : "Save changes"}
        </button>

      </div>
    </div>
  );
}