"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

import { CalendarDays, CheckCircle2, Loader2, ArrowRight } from "lucide-react";

import BookingCalendar from "./BookingCalendar";

import { formatTime, formatAppointmentDate } from "@/lib/availability-utils";

import type { AvailabilitySlot } from "@/types/availability";
import ReferenceUpload from "./ReferenceUpload";

const inputClass =
  "w-full min-h-12 rounded-md border border-white/15 bg-dark px-3.5 py-3 text-base text-white placeholder:text-neutral-600 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold";

const labelClass = "mb-2 block text-sm font-medium text-neutral-300";

const tattooStyles = [
  "Minimalist",
  "Fine line",
  "Lettering",
  "Blackwork",
  "Geometric",
  "Custom art",
  "Not sure yet",
];

export default function BookingForm() {
  const [selectedSlot, setSelectedSlot] = useState<AvailabilitySlot | null>(
    null,
  );

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  function resetForm() {
    setSelectedSlot(null);
    setSubmitted(false);
    setLoading(false);
    setError("");
    setRefreshKey((previous) => previous + 1);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (loading) return;

    setError("");

    if (!selectedSlot) {
      setError("Please select an appointment date and time.");
      return;
    }

    const form = new FormData(event.currentTarget);

    const email = String(form.get("email") ?? "").trim();
    const phone = String(form.get("phone") ?? "").trim();

    if (!email && !phone) {
      setError("Please provide an email or phone number.");
      return;
    }

    form.set("slotId", selectedSlot.id);

    const referenceImage = form.get("referenceImage");

    if (referenceImage instanceof File) {
      if (referenceImage.size > 4 * 1024 * 1024) {
        setError("Reference image must be smaller than 4 MB.");
        return;
      }
    }

    setLoading(true);

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        body: form,
      });

      if (response.status === 413) {
        setError("Your image is too large. Please select a smaller image.");
        return;
      }

      const result = await response.json();

      if (!response.ok) {
        setError(result.error ?? "Unable to submit your appointment.");

        if (response.status === 409) {
          setSelectedSlot(null);
          setRefreshKey((previous) => previous + 1);
        }

        return;
      }

      setSubmitted(true);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-xl border border-gold/20 bg-surface px-5 py-10 text-center sm:px-8">
        <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-gold/10">
          <CheckCircle2 size={32} className="text-gold" />
        </div>

        <h2 className="mt-5 font-display text-2xl sm:text-3xl">
          Request submitted.
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-neutral-400">
          Thank you for choosing Ink by Sajan. Your appointment request has been
          received. I will contact you to discuss your tattoo and confirm the
          booking.
        </p>

        {selectedSlot && (
          <div className="mt-6 space-y-2 rounded-lg border border-white/10 bg-dark p-4">
            <p className="text-xs text-neutral-500">Requested appointment</p>

            <p className="text-sm font-medium text-white">
              {formatAppointmentDate(selectedSlot.start_at)}
            </p>

            <p className="text-sm text-neutral-300">
              {formatTime(selectedSlot.start_at)}
              {" – "}
              {formatTime(selectedSlot.end_at)}
            </p>

            <span className="mt-2 inline-block rounded-full bg-gold/10 px-3 py-1 text-xs text-gold">
              Pending confirmation
            </span>
          </div>
        )}

        <div className="mt-7 space-y-3">
          <Link
            href="/"
            onClick={resetForm}
            className="flex min-h-12 w-full items-center justify-center rounded-md bg-gold px-4 py-3 text-sm font-semibold text-black hover:brightness-110"
          >
            Return home
          </Link>

          <button
            type="button"
            onClick={resetForm}
            className="min-h-12 w-full rounded-md border border-white/10 px-4 py-3 text-sm text-neutral-300 hover:border-gold hover:text-gold"
          >
            Make another booking
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-w-0 rounded-xl border border-white/10 bg-surface p-4 sm:p-7">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* APPOINTMENT SELECTION */}

        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <CalendarDays size={22} className="shrink-0 text-gold" />

            <h2 className="font-display text-xl sm:text-2xl">
              Choose your appointment.
            </h2>
          </div>

          <p className="text-sm leading-relaxed text-neutral-400">
            Select an available date and time for your tattoo session.
          </p>

          <BookingCalendar
            selectedSlot={selectedSlot}
            onSelect={(slot) => {
              setSelectedSlot(slot);
              setError("");
            }}
            refreshKey={refreshKey}
          />

          {selectedSlot && (
            <div className="rounded-lg border border-gold/20 bg-gold/5 p-4">
              <p className="text-xs font-medium text-gold">
                Selected appointment
              </p>

              <p className="mt-2 text-sm font-medium">
                {formatAppointmentDate(selectedSlot.start_at)}
              </p>

              <p className="mt-1 text-sm text-neutral-400">
                {formatTime(selectedSlot.start_at)}
                {" – "}
                {formatTime(selectedSlot.end_at)}
              </p>
            </div>
          )}
        </section>

        <div className="border-t border-white/10" />

        {/* CUSTOMER INFORMATION */}

        <section className="space-y-5">
          <h2 className="font-display text-xl sm:text-2xl">Your details.</h2>

          <div>
            <label htmlFor="fullName" className={labelClass}>
              Full name *
            </label>

            <input
              id="fullName"
              name="fullName"
              required
              autoComplete="name"
              maxLength={100}
              placeholder="Your full name"
              className={inputClass}
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="email" className={labelClass}>
                Email
              </label>

              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                maxLength={200}
                placeholder="Your email address"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="phone" className={labelClass}>
                Phone
              </label>

              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                maxLength={40}
                placeholder="Your phone number"
                className={inputClass}
              />
            </div>
          </div>

          <p className="text-xs text-neutral-500">
            Please provide at least one contact method.
          </p>
        </section>

        <div className="border-t border-white/10" />

        {/* TATTOO INFORMATION */}

        <section className="space-y-5">
          <h2 className="font-display text-xl sm:text-2xl">
            Tell me about your tattoo.
          </h2>

          <div>
            <label htmlFor="style" className={labelClass}>
              Tattoo style *
            </label>

            <select
              id="style"
              name="style"
              required
              defaultValue=""
              className={`${inputClass} [color-scheme:dark]`}
            >
              <option value="" disabled>
                Select a tattoo style
              </option>

              {tattooStyles.map((style) => (
                <option key={style} value={style}>
                  {style}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="placement" className={labelClass}>
                Body placement *
              </label>

              <input
                id="placement"
                name="placement"
                required
                maxLength={100}
                placeholder="e.g. Forearm"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="size" className={labelClass}>
                Approximate size *
              </label>

              <input
                id="size"
                name="size"
                required
                maxLength={80}
                placeholder="e.g. 10 cm"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label htmlFor="description" className={labelClass}>
              Describe your tattoo idea *
            </label>

            <textarea
              id="description"
              name="description"
              required
              minLength={5}
              maxLength={2000}
              rows={5}
              placeholder="Tell me about your tattoo idea, its meaning or any references you have in mind..."
              className={`${inputClass} resize-y`}
            />
          </div>
          <ReferenceUpload />
        </section>

        {error && (
          <p
            role="alert"
            className="rounded-lg border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-400"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading || !selectedSlot}
          className="flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-gold px-5 py-4 text-sm font-semibold text-black transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {loading ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              Request appointment
              <ArrowRight size={18} />
            </>
          )}
        </button>

        <p className="text-center text-xs leading-relaxed text-neutral-500">
          Your selected time will be reserved when your request is submitted.
          Your appointment is subject to confirmation after discussing your
          tattoo design.
        </p>
      </form>
    </div>
  );
}
