import type { Metadata } from "next";
import BookingForm from "@/app/components/booking/BookingForm";
import { CalendarDays, MessageCircle, PenLine } from "lucide-react";

export const metadata: Metadata = { title: "Book a tattoo" };

const steps = [
  { icon: PenLine, title: "Share your idea", text: "Describe your preferred style, size and placement." },
  { icon: MessageCircle, title: "Discuss your design", text: "The artist can review your idea and discuss the quote." },
  { icon: CalendarDays, title: "Arrange an appointment", text: "Agree on the date and time directly with the artist." },
];

export default function BookingPage() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-10 md:py-16 lg:px-10">
      <div className="grid items-start gap-8 md:grid-cols-[.8fr_1.2fr] lg:gap-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[.2em] text-gold">Bookings</p>
          <h1 className="mt-3 font-display text-5xl leading-tight md:text-6xl">Start your next tattoo.</h1>
          <p className="mt-4 max-w-md leading-relaxed text-neutral-400">Tell us what you have in mind. The more detail you provide, the easier it is to discuss your design.</p>
          <div className="mt-7 space-y-5">
            {steps.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold"><Icon size={21}/></div>
                <div><h2 className="font-medium">{title}</h2><p className="mt-1 text-sm leading-relaxed text-neutral-400">{text}</p></div>
              </div>
            ))}
          </div>
        </div>
        <BookingForm />
      </div>
    </section>
  );
}
