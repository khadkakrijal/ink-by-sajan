"use client";

import { CheckCircle2, Clock } from "lucide-react";
import { formatTime } from "@/lib/availability-utils";
import type { AvailabilitySlot } from "@/types/availability";

type Props = {
  slots: AvailabilitySlot[];
  selectedSlot: AvailabilitySlot | null;
  onSelect: (slot: AvailabilitySlot) => void;
};

export default function TimeSlotPicker({
  slots,
  selectedSlot,
  onSelect,
}: Props) {
  if (slots.length === 0) {
    return (
      <p className="rounded-md border border-white/10 p-4 text-sm text-neutral-400">
        No appointment times are available for this date.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium text-white">Available times</h3>

      <div className="grid gap-2 sm:grid-cols-2">
        {slots.map((slot) => {
          const active = selectedSlot?.id === slot.id;

          return (
            <button
              key={slot.id}
              type="button"
              aria-pressed={active}
              onClick={() => onSelect(slot)}
              className={`flex min-h-12 items-center gap-2 rounded-lg border p-3 text-xs transition sm:text-sm ${
                active
                  ? "border-gold bg-gold/10 text-gold"
                  : "border-white/10 bg-dark text-neutral-300 hover:border-gold/40"
              }`}
            >
              {active ? (
                <CheckCircle2 size={17} className="shrink-0" />
              ) : (
                <Clock size={17} className="shrink-0" />
              )}

              <span>
                {formatTime(slot.start_at)}
                {" – "}
                {formatTime(slot.end_at)}
              </span>
            </button>
          );
        })}
      </div>

      <p className="text-xs text-neutral-500">
        All appointment times are in Darwin local time.
      </p>
    </div>
  );
}
