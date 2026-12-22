import { Plus } from "lucide-react";

const questions = [
  { question: "How much will my tattoo cost?", answer: "The quote depends on the design, size, placement and time required. Include as much detail as possible in your booking enquiry so the artist can discuss pricing." },
  { question: "Can I bring my own design?", answer: "Yes. Describe your idea or reference design in your enquiry so the artist can discuss it with you." },
  { question: "Does the booking request confirm my appointment?", answer: "No. An enquiry is a request only. A date, time and price need to be agreed directly with the artist." },
];

export default function FAQ() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-12 md:py-20 lg:px-10">
      <div className="grid gap-6 md:grid-cols-[.75fr_1fr] md:gap-14">
        <div><p className="text-xs font-semibold uppercase tracking-[.2em] text-gold">FAQ</p><h2 className="mt-2 font-display text-4xl md:text-5xl">Before you book.</h2></div>
        <div className="divide-y divide-white/10 border-y border-white/10">
          {questions.map(({ question, answer }) => (
            <details key={question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden">{question}<Plus size={20} className="shrink-0 text-gold transition group-open:rotate-45" /></summary>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-400">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
