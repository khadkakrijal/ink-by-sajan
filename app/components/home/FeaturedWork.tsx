import Link from "next/link";
import { tattoos } from "@/app/data/tattoos";
import TattooGallery from "@/app/components/portfolio/TattooGallery";

export default function FeaturedWork() {
  return (
    <section id="portfolio" className="mx-auto max-w-7xl px-5 py-12 md:py-20 lg:px-10">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div><p className="text-xs font-semibold uppercase tracking-[.2em] text-gold">Portfolio</p><h2 className="mt-2 font-display text-4xl md:text-5xl">Selected work.</h2></div>
        <Link href="/portfolio" className="border-b border-gold pb-1 text-sm font-medium text-gold hover:text-gold-light">View all tattoos</Link>
      </div>
      <TattooGallery items={tattoos.filter((tattoo) => tattoo.featured)} showFilters={false} />
    </section>
  );
}
