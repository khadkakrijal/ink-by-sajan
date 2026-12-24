"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

import {
  changeMonth,
  formatMonth,
  getCalendarDays,
} from "@/lib/availability-utils";

type Props = {
  month: string;
  minDate: string;
  selectedDates: string[];
  markedDates?: string[];
  allowedDates?: string[];
  onMonthChange: (month: string) => void;
  onSelectDate: (date: string) => void;
};

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function AvailabilityCalendar({
  month,
  minDate,
  selectedDates,
  markedDates = [],
  allowedDates,
  onMonthChange,
  onSelectDate,
}: Props) {
  const { offset, days } = getCalendarDays(month);

  return (
    <div className="min-w-0 rounded-xl border border-white/10 bg-surface p-3 sm:p-5">
      <div className="mb-5 flex items-center justify-between gap-2">
        <button
          type="button"
          aria-label="Previous month"
          disabled={month <= minDate.slice(0, 7)}
          onClick={() => onMonthChange(changeMonth(month, -1))}
          className="flex size-10 items-center justify-center rounded-md border border-white/10 hover:border-gold/50 disabled:opacity-30"
        >
          <ChevronLeft size={18} />
        </button>

        <h3 className="text-sm font-semibold sm:text-lg">
          {formatMonth(month)}
        </h3>

        <button
          type="button"
          aria-label="Next month"
          onClick={() => onMonthChange(changeMonth(month, 1))}
          className="flex size-10 items-center justify-center rounded-md border border-white/10 hover:border-gold/50"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 sm:gap-2">
        {weekdays.map((day) => (
          <div
            key={day}
            className="py-2 text-center text-[10px] text-neutral-500 sm:text-xs"
          >
            {day}
          </div>
        ))}

        {Array.from({ length: offset }).map((_, index) => (
          <div key={`empty-${index}`} />
        ))}

        {days.map((date) => {
          const selected = selectedDates.includes(date);
          const marked = markedDates.includes(date);

          const disabled =
            date < minDate ||
            (allowedDates !== undefined && !allowedDates.includes(date));

          return (
            <button
              key={date}
              type="button"
              disabled={disabled}
              aria-pressed={selected}
              aria-label={date}
              onClick={() => onSelectDate(date)}
              className={`
                relative flex min-h-10 items-center
                justify-center rounded-md text-xs
                font-medium transition sm:min-h-12
                sm:text-sm
                ${
                  selected
                    ? "bg-gold text-black"
                    : marked
                      ? "border border-gold/30 bg-gold/10 text-gold"
                      : "bg-white/5 text-neutral-300"
                }
                ${
                  disabled
                    ? "cursor-not-allowed opacity-25"
                    : "hover:bg-gold/20"
                }
              `}
            >
              {Number(date.slice(-2))}

              {marked && !selected && (
                <span className="absolute bottom-1 size-1 rounded-full bg-gold" />
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap gap-4 text-xs text-neutral-400">
        <div className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-gold" />
          Selected
        </div>

        <div className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-gold/30" />
          Available
        </div>
      </div>
    </div>
  );
}
