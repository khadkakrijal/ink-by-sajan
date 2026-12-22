import type { Metadata } from "next";
import TattooGallery from "@/app/components/portfolio/TattooGallery";
import BookingCTA from "@/app/components/home/BookingCTA";

export const metadata: Metadata = {
  title: "My Work",
  description:
    "Explore my collection of tattoos, fine line art, lettering and custom designs.",
};

export default function PortfolioPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 py-10 md:py-16 lg:px-10">

        {/* Section Heading */}
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
          The Art Behind the Ink
        </p>

        <h1 className="mt-3 font-display text-5xl text-white md:text-7xl">
          My <span className="italic text-gold">work.</span>
        </h1>

        <p className="mt-4 max-w-xl leading-relaxed text-neutral-400">
          Explore a collection of tattoos I've created, each with its
          own story, meaning and individuality. Select any design
          for a closer look.
        </p>

        {/* Tattoo Gallery */}
        <div className="mt-8 md:mt-12">
          <TattooGallery />
        </div>

      </section>

      <BookingCTA />
    </>
  );
}