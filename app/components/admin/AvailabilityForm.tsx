"use client";

import { useState, type FormEvent } from "react";
import { CalendarPlus, Loader2 } from "lucide-react";
import { publishAvailability } from "@/app/actions/availability";

type Props = {
  selectedDates: string[];
  onPublished: () => void;
};

const inputClass =
  "min-h-11 w-full rounded-md border border-white/10 bg-dark px-3 py-3 text-sm outline-none focus:border-gold [color-scheme:dark]";

const durations = [
  { label: "30 minutes", value: 30 },
  { label: "1 hour", value: 60 },
  { label: "1 hour 30 minutes", value: 90 },
  { label: "2 hours", value: 120 },
  { label: "2 hours 30 minutes", value: 150 },
  { label: "3 hours", value: 180 },
  { label: "4 hours", value: 240 },
  { label: "5 hours", value: 300 },
  { label: "6 hours", value: 360 },
];

export default function AvailabilityForm({
  selectedDates,
  onPublished,
}: Props) {
  const [startTime, setStartTime] = useState("10:00");
  const [endTime, setEndTime] = useState("16:00");
  const [duration, setDuration] = useState(120);
  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  function toMinutes(time: string) {
    const [hours, minutes] = time.split(":").map(Number);
    return hours * 60 + minutes;
  }

  const slotCount = Math.max(
    0,
    Math.floor((toMinutes(endTime) - toMinutes(startTime)) / duration),
  );

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();

    setMessage("");
    setSuccess(false);

    if (!selectedDates.length || !slotCount) {
      setMessage("Select valid dates and working hours.");
      return;
    }

    setLoading(true);

    try {
      const result = await publishAvailability({
        dates: selectedDates,
        startTime,
        endTime,
        duration,
      });

      setSuccess(result.success);
      setMessage(result.message);

      if (result.success) {
        onPublished();
      }
    } catch {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-xl border border-white/10 bg-surface p-4 sm:p-6"
    >
      <div>
        <h2 className="font-display text-2xl">Set working hours</h2>

        <p className="mt-2 text-sm text-neutral-400">
          {selectedDates.length} dates selected
        </p>
      </div>

      <div className="grid min-w-0 grid-cols-2 gap-3">
        <div className="min-w-0">
          <label
            htmlFor="startTime"
            className="mb-2 block text-sm text-neutral-300"
          >
            Start time
          </label>

          <input
            id="startTime"
            type="time"
            required
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            className={inputClass}
          />
        </div>

        <div className="min-w-0">
          <label
            htmlFor="endTime"
            className="mb-2 block text-sm text-neutral-300"
          >
            End time
          </label>

          <input
            id="endTime"
            type="time"
            required
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="duration"
          className="mb-2 block text-sm text-neutral-300"
        >
          Appointment duration
        </label>

        <select
          id="duration"
          value={duration}
          onChange={(e) => setDuration(Number(e.target.value))}
          className={inputClass}
        >
          {durations.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </div>

      <div className="rounded-lg border border-gold/20 bg-gold/5 p-4">
        <p className="text-sm text-neutral-400">
          Appointment slots per full day
        </p>

        <p className="mt-1 text-2xl font-semibold text-gold">
          {slotCount || 0}
        </p>

        <p className="mt-1 text-xs text-neutral-400">
          Up to {slotCount * selectedDates.length} slots in total. Past times
          are excluded automatically.
        </p>
      </div>

      {message && (
        <p
          role="status"
          className={`text-sm ${success ? "text-green-400" : "text-red-400"}`}
        >
          {message}
        </p>
      )}

      <button
        type="submit"
        disabled={loading || !selectedDates.length || !slotCount}
        className="flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-gold px-4 py-3 text-sm font-semibold text-black transition hover:brightness-110 disabled:opacity-40"
      >
        {loading ? (
          <Loader2 size={18} className="animate-spin" />
        ) : (
          <CalendarPlus size={18} />
        )}

        {loading ? "Publishing..." : "Publish availability"}
      </button>

      <p className="text-center text-xs text-neutral-500">
        All times are based on Darwin local time.
      </p>
    </form>
  );
}
