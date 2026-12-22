import Image from "next/image";
import type { Tattoo } from "@/app/data/tattoos";

export default function TattooCard({ tattoo, onSelect }: { tattoo: Tattoo; onSelect: (tattoo: Tattoo) => void }) {
  return (
    <button type="button" onClick={() => onSelect(tattoo)} className="group min-w-0 overflow-hidden rounded-lg border border-white/10 bg-surface text-left transition hover:border-gold/60 focus-visible:border-gold" aria-label={`View ${tattoo.title}`}>
      <div className="relative aspect-[4/5] overflow-hidden bg-neutral-900 sm:aspect-[3/4]">
        <Image src={tattoo.image} alt={tattoo.alt} fill sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 25vw" className="object-cover transition duration-500 group-hover:scale-105" style={{ objectPosition: tattoo.position ?? "center" }} />
      </div>
      <div className="p-3 sm:p-4">
        <p className="text-xs font-medium text-gold">{tattoo.category}</p>
        <h3 className="mt-1 text-sm font-medium leading-snug text-neutral-100 sm:text-base">{tattoo.title}</h3>
      </div>
    </button>
  );
}
