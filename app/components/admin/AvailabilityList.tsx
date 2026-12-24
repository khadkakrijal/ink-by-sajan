"use client";

import { useState } from "react";
import { Clock, Loader2 } from "lucide-react";

import { updateAvailabilityStatus } from "@/app/actions/availability";

import {
  darwinDate,
  formatTime,
  formatAppointmentDate,
} from "@/lib/availability-utils";

import type { AdminAvailabilitySlot } from "@/types/availability";

type Props = {
  slots: AdminAvailabilitySlot[];
  onChanged: () => void;
};

export default function AvailabilityList({ slots, onChanged }: Props) {
  const [loadingId, setLoadingId] = useState("");
  const [message, setMessage] = useState("");

  const grouped = slots.reduce<Record<string, AdminAvailabilitySlot[]>>(
    (result, slot) => {
      const day = darwinDate(slot.start_at);

      (result[day] ??= []).push(slot);
      return result;
    },
    {},
  );

  async function toggleSlot(slot: AdminAvailabilitySlot) {
    setLoadingId(slot.id);
    setMessage("");

    try {
      const result = await updateAvailabilityStatus(
        slot.id,
        !slot.is_available,
      );

      setMessage(result.message);

      if (result.success) {
        onChanged();
      }
    } catch {
      setMessage("Unable to update this slot.");
    } finally {
      setLoadingId("");
    }
  }

  return (
    <section className="space-y-5">
      <div>
        <h2 className="font-display text-2xl">Published appointments</h2>

        <p className="mt-2 text-sm text-neutral-400">
          View and manage your appointment time slots.
        </p>
      </div>

      {message && (
        <p role="status" className="text-sm text-gold">
          {message}
        </p>
      )}

      {slots.length === 0 && (
        <div className="rounded-xl border border-dashed border-white/15 p-8 text-center text-sm text-neutral-400">
          No appointments published for this month.
        </div>
      )}

      {Object.entries(grouped).map(([day, items]) => (
        <div
          key={day}
          className="overflow-hidden rounded-xl border border-white/10 bg-surface"
        >
          <h3 className="border-b border-white/10 px-4 py-4 text-sm font-medium text-gold sm:px-6 sm:text-base">
            {formatAppointmentDate(items[0].start_at)}
          </h3>

          <div className="divide-y divide-white/10">
            {items.map((slot) => {
              const reserved = Boolean(slot.booking_status);

              const status =
                slot.booking_status ??
                (slot.is_available ? "available" : "disabled");

              const statusClass = reserved
                ? "bg-yellow-500/10 text-yellow-400"
                : slot.is_available
                  ? "bg-green-500/10 text-green-400"
                  : "bg-white/5 text-neutral-400";

              return (
                <div
                  key={slot.id}
                  className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6"
                >
                  <div className="flex items-center gap-2 text-sm">
                    <Clock size={16} className="shrink-0 text-neutral-500" />

                    <span>
                      {formatTime(slot.start_at)}
                      {" – "}
                      {formatTime(slot.end_at)}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs capitalize ${statusClass}`}
                    >
                      {status}
                    </span>

                    {!reserved && (
                      <button
                        type="button"
                        disabled={Boolean(loadingId)}
                        onClick={() => toggleSlot(slot)}
                        className="min-h-10 rounded-md border border-white/10 px-3 text-xs text-neutral-300 transition hover:border-gold hover:text-gold disabled:opacity-50"
                      >
                        {loadingId === slot.id ? (
                          <Loader2 size={16} className="animate-spin" />
                        ) : slot.is_available ? (
                          "Disable"
                        ) : (
                          "Enable"
                        )}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </section>
  );
}
