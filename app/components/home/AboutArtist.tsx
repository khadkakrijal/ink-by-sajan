import Image from "next/image";
import Link from "next/link";
import { MapPin, Check } from "lucide-react";
import { FaInstagram } from "react-icons/fa";

const specialties = [
  "Minimal Tattoos",
  "Fine-Line Designs",
  "Custom & Personalised Artwork",
  "Affordable Pricing",
];

export default function AboutArtist() {
  return (
    <section id="about" className="border-y border-white/10 bg-surface">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-12 md:grid-cols-2 md:gap-14 md:py-20 lg:px-10">
        {/* Featured Tattoo */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10">
          <Image
            src="/images/tattoos/mountain-back.jpeg"
            alt="Custom mountain and forest tattoo by Sajan"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        {/* Artist Introduction */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Introducing Ink by Sajan
          </p>

          <h2 className="mt-3 font-display text-4xl text-white md:text-5xl">
            Namaste! I&apos;m <span className="italic text-gold">Sajan.</span>
          </h2>

          <p className="mt-5 leading-relaxed text-neutral-400">
            I&apos;m a Nepalese tattoo artist based in Darwin, NT. I&apos;m
            passionate about creating simple, meaningful and timeless tattoos.
          </p>

          <p className="mt-3 leading-relaxed text-neutral-400">
            My focus is on minimalist and fine-line tattoo art, where even the
            smallest details can tell a beautiful story.
          </p>

          <p className="mt-3 leading-relaxed text-neutral-400">
            I offer personalised tattoo designs from my home-based studio, with
            affordable and reasonable pricing.
          </p>

          <p className="mt-3 leading-relaxed text-neutral-400">
            Whether it&apos;s your first tattoo or another meaningful addition
            to your collection, I&apos;m here to bring your ideas to life
            through art.
          </p>

          {/* Specialties */}
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {specialties.map((specialty) => (
              <div key={specialty} className="flex items-center gap-2">
                <Check size={16} className="shrink-0 text-gold" />

                <span className="text-sm text-neutral-300">{specialty}</span>
              </div>
            ))}
          </div>

          {/* Studio Location */}
          <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-5">
            <MapPin size={18} className="shrink-0 text-gold" />

            <span className="text-sm text-neutral-300">
              Darwin, NT — Home-Based Studio
            </span>
          </div>

          {/* Brand Tagline */}
          <p className="mt-5 font-display text-xl italic text-gold">
            Less ink. More meaning.
          </p>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/booking"
              className="inline-flex items-center justify-center rounded-md bg-gold px-5 py-3 text-sm font-semibold text-black transition-colors hover:bg-gold-light"
            >
              Book a tattoo
            </Link>

            <a
              href="https://www.instagram.com/inkbysajan/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-gold/40 px-5 py-3 text-sm font-semibold text-gold transition hover:bg-gold/10"
            >
              <FaInstagram className="h-5 w-5" />
              @inkbysajan
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
