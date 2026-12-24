"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";

import AvailabilityCalendar from "./AvailabilityCalendar";
import AvailabilityForm from "./AvailabilityForm";
import AvailabilityList from "./AvailabilityList";

import { getAdminAvailability } from "@/app/actions/availability";
import { darwinDate } from "@/lib/availability-utils";

import type { AdminAvailabilitySlot } from "@/types/availability";

export default function AvailabilityManager() {
  const [today, setToday] = useState("");
  const [month, setMonth] = useState("");

  const [selectedDates, setSelectedDates] = useState<string[]>([]);

  const [slots, setSlots] = useState<AdminAvailabilitySlot[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    const date = darwinDate(new Date());

    setToday(date);
    setMonth(date.slice(0, 7));
  }, []);

  useEffect(() => {
    if (!month) return;

    let active = true;

    async function load() {
      setLoading(true);
      setError("");

      try {
        const result = await getAdminAvailability(month);

        if (active) {
          setSlots(result.slots);
          setError(result.error ?? "");
        }
      } catch {
        if (active) {
          setSlots([]);
          setError("Unable to load availability.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    void load();

    return () => {
      active = false;
    };
  }, [month, revision]);

  function selectDate(date: string) {
    setSelectedDates((previous) =>
      previous.includes(date)
        ? previous.filter((item) => item !== date)
        : [...previous, date].sort(),
    );
  }

  function refresh() {
    setRevision((previous) => previous + 1);
  }

  function handleMonthChange(value: string) {
    setMonth(value);
    setSelectedDates([]);
    setSlots([]);
  }

  if (!month) {
    return (
      <div className="flex justify-center py-16">
        <Loader2 className="animate-spin text-gold" />
      </div>
    );
  }

  const availableDates = [
    ...new Set(
      slots
        .filter((slot) => slot.is_available && !slot.booking_status)
        .map((slot) => darwinDate(slot.start_at)),
    ),
  ];

  const availableCount = slots.filter(
    (slot) => slot.is_available && !slot.booking_status,
  ).length;

  const reservedCount = slots.filter((slot) =>
    Boolean(slot.booking_status),
  ).length;

  const stats = [
    { label: "Total slots", value: slots.length },
    { label: "Available", value: availableCount },
    { label: "Reserved", value: reservedCount },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-3 gap-2 sm:gap-4">
        {stats.map((item) => (
          <div
            key={item.label}
            className="rounded-lg border border-white/10 bg-surface p-3 sm:p-5"
          >
            <p className="text-xs text-neutral-400">{item.label}</p>

            <p className="mt-2 text-2xl font-semibold text-gold sm:text-3xl">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      <div className="grid min-w-0 items-start gap-6 lg:grid-cols-2">
        <div className="min-w-0 space-y-3">
          <AvailabilityCalendar
            month={month}
            minDate={today}
            selectedDates={selectedDates}
            markedDates={availableDates}
            onMonthChange={handleMonthChange}
            onSelectDate={selectDate}
          />

          <div className="flex items-center justify-between">
            <p className="text-xs text-neutral-400">
              Select one or more dates.
            </p>

            <button
              type="button"
              onClick={() => setSelectedDates([])}
              className="text-xs text-gold hover:underline"
            >
              Clear selection
            </button>
          </div>
        </div>

        <AvailabilityForm
          selectedDates={selectedDates}
          onPublished={() => {
            setSelectedDates([]);
            refresh();
          }}
        />
      </div>

      {error && (
        <div role="alert" className="text-sm text-red-400">
          {error}

          <button
            type="button"
            onClick={refresh}
            className="ml-3 text-gold underline"
          >
            Retry
          </button>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-12">
          <Loader2 className="animate-spin text-gold" />
        </div>
      ) : (
        <AvailabilityList slots={slots} onChanged={refresh} />
      )}
    </div>
  );
}
