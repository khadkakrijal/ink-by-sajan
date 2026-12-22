"use client";

import { useState, type FormEvent } from "react";
import { CalendarDays, CheckCircle2, Loader2 } from "lucide-react";
import Link from "next/link";

const styles = [
  "Fine line",
  "Lettering",
  "Blackwork",
  "Geometric",
  "Custom art",
  "Not sure yet",
];

const inputClass =
  "w-full min-h-12 rounded-lg border border-white/15 bg-dark px-3.5 py-3 text-base text-white placeholder:text-neutral-600 outline-none focus:border-gold focus:ring-1 focus:ring-gold";

const labelClass = "mb-2 block text-sm font-medium text-neutral-200";

export default function BookingForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  function resetForm() {
    setSuccess(false);
    setError("");
    setLoading(false);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (loading) return;

    setError("");

    const formData = new FormData(event.currentTarget);

    const value = (name: string) => String(formData.get(name) ?? "").trim();

    const booking = {
      full_name: value("full_name"),
      email: value("email"),
      phone: value("phone"),
      tattoo_style: value("tattoo_style"),
      body_placement: value("body_placement"),
      tattoo_size: value("tattoo_size"),
      preferred_date: value("preferred_date"),
      description: value("description"),
    };

    if (!booking.email && !booking.phone) {
      setError("Please provide an email address or phone number.");
      return;
    }

    const now = new Date();

    const today = [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, "0"),
      String(now.getDate()).padStart(2, "0"),
    ].join("-");

    if (booking.preferred_date && booking.preferred_date < today) {
      setError("Please select today or a future date.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(booking),
      });

      const result = await response.json();

      if (!response.ok) {
        setError(result.error || "Unable to submit your request.");
        return;
      }

      setSuccess(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <div className="rounded-xl border border-gold/20 bg-surface px-6 py-12 text-center">
        <CheckCircle2 size={56} className="mx-auto text-gold" />

        <h2 className="mt-5 font-display text-3xl">Request received!</h2>

        <p className="mt-4 text-sm leading-relaxed text-neutral-400">
          Thank you for sharing your tattoo idea. I'll be in touch to discuss
          your design and arrange your appointment.
        </p>

        <p className="mt-3 text-xs text-neutral-400">
          Your appointment has not been confirmed yet.
        </p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/"
            onClick={resetForm}
            className="rounded-lg bg-gold px-6 py-3 text-sm font-semibold text-black transition hover:bg-gold-light"
          >
            Return home
          </Link>

          <button
            type="button"
            onClick={resetForm}
            className="rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-gold hover:text-gold"
          >
            New booking
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-xl border border-white/10 bg-surface p-5 md:p-7"
    >
      <div className="mb-2 flex items-center gap-3">
        <CalendarDays size={24} className="text-gold" />

        <h2 className="font-display text-2xl">Your tattoo enquiry</h2>
      </div>

      {/* Customer Name */}
      <div>
        <label htmlFor="full_name" className={labelClass}>
          Full name *
        </label>

        <input
          id="full_name"
          name="full_name"
          autoComplete="name"
          required
          maxLength={100}
          placeholder="Your full name"
          className={inputClass}
        />
      </div>

      {/* Contact Details */}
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
            placeholder="you@example.com"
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
            placeholder="Phone number"
            className={inputClass}
          />
        </div>
      </div>

      <p className="text-xs text-neutral-400">
        Provide at least one contact method.
      </p>

      {/* Tattoo Style */}
      <div>
        <label htmlFor="tattoo_style" className={labelClass}>
          Tattoo style *
        </label>

        <select
          id="tattoo_style"
          name="tattoo_style"
          required
          defaultValue=""
          className={inputClass}
        >
          <option value="" disabled>
            Select your style
          </option>

          {styles.map((style) => (
            <option key={style} value={style}>
              {style}
            </option>
          ))}
        </select>
      </div>

      {/* Tattoo Placement and Size */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="body_placement" className={labelClass}>
            Body placement
          </label>

          <input
            id="body_placement"
            name="body_placement"
            maxLength={100}
            placeholder="e.g. Forearm"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="tattoo_size" className={labelClass}>
            Approximate size
          </label>

          <input
            id="tattoo_size"
            name="tattoo_size"
            maxLength={80}
            placeholder="e.g. 10 cm"
            className={inputClass}
          />
        </div>
      </div>

      {/* Preferred Date */}
      <div>
        <label htmlFor="preferred_date" className={labelClass}>
          Preferred date
        </label>

        <input
          id="preferred_date"
          name="preferred_date"
          type="date"
          className={inputClass}
        />

        <p className="mt-2 text-xs text-neutral-400">
          Your preferred date is subject to availability.
        </p>
      </div>

      {/* Tattoo Description */}
      <div>
        <label htmlFor="description" className={labelClass}>
          Describe your tattoo idea *
        </label>

        <textarea
          id="description"
          name="description"
          required
          maxLength={2000}
          rows={5}
          placeholder="Tell me about your tattoo idea..."
          className={`${inputClass} resize-y`}
        />
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400"
        >
          {error}
        </p>
      )}

      {/* Submission */}
      <button
        type="submit"
        disabled={loading}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-gold px-5 py-4 font-semibold text-black transition hover:bg-gold-light disabled:opacity-60"
      >
        {loading && <Loader2 size={18} className="animate-spin" />}

        {loading ? "Submitting..." : "Submit booking request"}
      </button>

      <p className="text-center text-xs leading-relaxed text-neutral-400">
        I'll use your contact details to respond to your tattoo enquiry and
        discuss your appointment.
      </p>
    </form>
  );
}
