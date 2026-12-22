import Image from "next/image";
import Link from "next/link";

export default function AboutArtist() {
  return (
    <section
      id="about"
      className="border-y border-white/10 bg-surface"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-12 md:grid-cols-2 md:gap-14 md:py-20 lg:px-10">

        {/* Featured Tattoo */}
        <div className="relative aspect-[5/3] overflow-hidden rounded-lg border border-white/10">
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
            Meet the Artist
          </p>

          <h2 className="mt-3 font-display text-4xl text-white md:text-5xl">
            Hi, I'm <span className="italic text-gold">Sajan.</span>
          </h2>

          <p className="mt-5 leading-relaxed text-neutral-400">
            I'm a tattoo artist passionate about turning personal
            stories, ideas and emotions into meaningful art.
          </p>

          <p className="mt-3 leading-relaxed text-neutral-400">
            From delicate fine-line tattoos and personalised lettering
            to bold blackwork and custom designs, I enjoy creating
            pieces that reflect your individuality.
          </p>

          <p className="mt-3 leading-relaxed text-neutral-400">
            Whether it's your first tattoo or another addition to
            your collection, I'd love to bring your vision to life.
          </p>

          <Link
            href="/booking"
            className="mt-6 inline-flex border-b border-gold pb-1 text-sm font-semibold text-gold transition-colors hover:text-gold-light"
          >
            Let's create something together
          </Link>
        </div>

      </div>
    </section>
  );
}