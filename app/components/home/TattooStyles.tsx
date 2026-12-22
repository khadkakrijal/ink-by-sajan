import { Feather, Type, Shapes, PenTool } from "lucide-react";
import Link from "next/link";

const styles = [
  { title: "Fine line", description: "Delicate details and thoughtful minimal designs.", icon: Feather },
  { title: "Lettering", description: "Names, dates, words and personalised script.", icon: Type },
  { title: "Geometric & blackwork", description: "Striking shapes, contrasts and strong lines.", icon: Shapes },
  { title: "Custom art", description: "Personal concepts, illustrations and meaningful imagery.", icon: PenTool },
];

export default function TattooStyles() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-12 md:py-20 lg:px-10">
      <p className="text-xs font-semibold uppercase tracking-[.2em] text-gold">Styles</p>
      <h2 className="mt-2 font-display text-4xl md:text-5xl">Find what feels like you.</h2>
      <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {styles.map(({ title, description, icon: Icon }) => (
          <div key={title} className="flex gap-4 rounded-lg border border-white/10 bg-surface p-5 lg:flex-col">
            <Icon size={28} strokeWidth={1.5} className="shrink-0 text-gold"/>
            <div><h3 className="font-display text-xl">{title}</h3><p className="mt-2 text-sm leading-relaxed text-neutral-400">{description}</p></div>
          </div>
        ))}
      </div>
      <Link href="/portfolio" className="mt-6 inline-block border-b border-gold pb-1 text-sm font-semibold text-gold">Explore the gallery</Link>
    </section>
  );
}
