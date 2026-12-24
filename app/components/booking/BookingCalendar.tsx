"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";

import AvailabilityCalendar from "@/app/components/admin/AvailabilityCalendar";
import TimeSlotPicker from "./TimeSlotPicker";

import { darwinDate } from "@/lib/availability-utils";
import type { AvailabilitySlot } from "@/types/availability";

type Props = {
  selectedSlot: AvailabilitySlot | null;
  onSelect: (slot: AvailabilitySlot | null) => void;
  refreshKey: number;
};

export default function BookingCalendar({
  selectedSlot,
  onSelect,
  refreshKey,
}: Props) {
  const [today, setToday] = useState("");
  const [month, setMonth] = useState("");
  const [selectedDate, setSelectedDate] = useState("");

  const [slots, setSlots] = useState<AvailabilitySlot[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const date = darwinDate(new Date());

    setToday(date);
    setMonth(date.slice(0, 7));
  }, []);

  useEffect(() => {
    if (!month) return;

    const controller = new AbortController();

    async function loadAvailability() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(`/api/availability?month=${month}`, {
          cache: "no-store",
          signal: controller.signal,
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error ?? "Unable to load availability.");
        }

        if (!controller.signal.aborted) {
          setSlots(result.slots ?? []);
        }
      } catch {
        if (!controller.signal.aborted) {
          setError("Unable to load available appointments.");
          setSlots([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void loadAvailability();

    return () => controller.abort();
  }, [month, refreshKey, retry]);

  const availableDates = [
    ...new Set(slots.map((slot) => darwinDate(slot.start_at))),
  ];

  const daySlots = slots.filter(
    (slot) => darwinDate(slot.start_at) === selectedDate,
  );

  function handleMonthChange(value: string) {
    setMonth(value);
    setSlots([]);
    setSelectedDate("");
    onSelect(null);
  }

  function handleDateChange(date: string) {
    setSelectedDate(date);
    onSelect(null);
  }

  if (!month) {
    return (
      <div className="flex justify-center py-10">
        <Loader2 className="animate-spin text-gold" size={24} />
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <AvailabilityCalendar
        month={month}
        minDate={today}
        selectedDates={selectedDate ? [selectedDate] : []}
        markedDates={availableDates}
        allowedDates={loading ? [] : availableDates}
        onMonthChange={handleMonthChange}
        onSelectDate={handleDateChange}
      />

      {loading ? (
        <div className="flex items-center justify-center gap-2 py-5 text-sm text-neutral-400">
          <Loader2 size={18} className="animate-spin" />
          Loading appointments...
        </div>
      ) : error ? (
        <div role="alert" className="text-sm text-red-400">
          {error}

          <button
            type="button"
            onClick={() => setRetry((previous) => previous + 1)}
            className="ml-3 text-gold underline"
          >
            Retry
          </button>
        </div>
      ) : availableDates.length === 0 ? (
        <div className="rounded-lg border border-white/10 bg-dark p-4 text-center">
          <p className="text-sm font-medium text-neutral-300">
            No appointments available this month.
          </p>

          <p className="mt-2 text-xs leading-relaxed text-neutral-500">
            Try another month or contact me on Instagram for further enquiries.
          </p>

          <a
            href="https://www.instagram.com/inkbysajan/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-sm text-gold hover:underline"
          >
            @inkbysajan
          </a>
        </div>
      ) : selectedDate ? (
        <TimeSlotPicker
          slots={daySlots}
          selectedSlot={selectedSlot}
          onSelect={onSelect}
        />
      ) : (
        <p className="text-center text-xs text-neutral-400">
          Select an available date to view appointment times.
        </p>
      )}
    </div>
  );
}
