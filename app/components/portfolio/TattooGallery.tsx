"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { categories, tattoos, type Tattoo, type TattooCategory } from "@/app/data/tattoos";
import TattooCard from "./TattooCard";

export default function TattooGallery({ items = tattoos, showFilters = true }: { items?: Tattoo[]; showFilters?: boolean }) {
  const [filter, setFilter] = useState<TattooCategory | "All">("All");
  const [active, setActive] = useState<Tattoo | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const visible = filter === "All" ? items : items.filter((item) => item.category === filter);

  useEffect(() => {
    const element = dialog.current;
    if (active && element && !element.open) element.showModal();
    if (!active && element?.open) element.close();
  }, [active]);

  function move(direction: number) {
    if (!active || !visible.length) return;
    const index = visible.findIndex((item) => item.id === active.id);
    setActive(visible[(index + direction + visible.length) % visible.length]);
  }

  return (
    <>
      {showFilters && (
        <div className="mb-6 flex flex-wrap gap-2" aria-label="Filter tattoo styles">
          {(["All", ...categories] as const).map((category) => (
            <button type="button" key={category} onClick={() => setFilter(category)} aria-pressed={filter === category} className={`min-h-10 rounded-full border px-4 py-2 text-xs font-medium transition sm:text-sm ${filter === category ? "border-gold bg-gold text-black" : "border-white/15 text-neutral-300 hover:border-gold hover:text-gold"}`}>
              {category}
            </button>
          ))}
        </div>
      )}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
        {visible.map((tattoo) => <TattooCard key={tattoo.id} tattoo={tattoo} onSelect={setActive} />)}
      </div>
      {visible.length === 0 && <p className="py-10 text-center text-neutral-400">No tattoos in this category yet.</p>}
      <dialog ref={dialog} onClose={() => setActive(null)} onClick={(event) => { if (event.target === event.currentTarget) setActive(null); }} className="fixed inset-0 m-auto max-h-[94dvh] w-[min(92vw,58rem)] max-w-none overflow-y-auto rounded-xl border border-white/15 bg-dark p-3 text-white backdrop:bg-black/85 sm:p-5" aria-labelledby="tattoo-dialog-title">
        {active && (
          <div>
            <div className="mb-3 flex items-center justify-between gap-3">
              <div><p className="text-xs text-gold">{active.category}</p><h2 id="tattoo-dialog-title" className="font-display text-xl">{active.title}</h2></div>
              <button type="button" onClick={() => setActive(null)} className="rounded-full border border-white/15 p-2.5 hover:border-gold" aria-label="Close image"><X size={22}/></button>
            </div>
            <div className="relative h-[55dvh] overflow-hidden rounded-md bg-black sm:h-[65dvh]">
              <Image src={active.image} alt={active.alt} fill sizes="90vw" className="object-contain" />
            </div>
            <div className="mt-4 flex items-center justify-between">
              <button type="button" onClick={() => move(-1)} className="flex items-center gap-2 p-2 text-sm hover:text-gold" aria-label="Previous tattoo"><ChevronLeft size={20}/> Previous</button>
              <span className="text-xs text-neutral-400">{visible.findIndex((item) => item.id === active.id) + 1} / {visible.length}</span>
              <button type="button" onClick={() => move(1)} className="flex items-center gap-2 p-2 text-sm hover:text-gold" aria-label="Next tattoo">Next <ChevronRight size={20}/></button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
