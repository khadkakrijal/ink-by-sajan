import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/10 bg-dark"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_45%,rgba(212,175,55,0.12),transparent_65%)]" />

      <div className="relative mx-auto grid min-h-[calc(100svh_-_68px_-_5rem_-_env(safe-area-inset-bottom))] max-w-7xl content-center items-center gap-6 px-5 py-6 md:min-h-[calc(100svh_-_80px)] md:grid-cols-2 md:gap-12 md:py-8 lg:px-10">

        {/* Left Content */}
        <div className="text-center md:text-left">

          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold md:text-sm">
            Tattoo · Fine Line · Custom Art
          </p>

          <h1 className="font-display text-[clamp(2.5rem,8vw,3.75rem)] leading-[1.05] tracking-tight text-white md:text-[clamp(3rem,min(6.5vw,11svh),5.5rem)]">
            Your story.
            <br />
            <span className="italic text-gold">
              In ink.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-neutral-400 md:mx-0 md:text-base lg:text-lg">
            Personal art, made to stay. Bring your ideas to life
            with tattoos inspired by what matters to you.
          </p>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">

            <Link
              href="/booking"
              className="rounded-sm bg-gold px-5 py-3 text-center text-sm font-bold text-black transition-colors hover:bg-gold-light md:px-6 md:py-3.5"
            >
              Book a consultation
            </Link>

            <Link
              href="/portfolio"
              className="rounded-sm border border-white/25 px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:border-gold hover:text-gold md:px-6 md:py-3.5"
            >
              Explore my work
            </Link>

          </div>
        </div>

        {/* Right Logo */}
        <div className="flex items-center justify-center">
          <Image
            src="/images/logo.png"
            alt="Ink by Sajan logo"
            width={600}
            height={600}
            priority
            className="h-auto w-full max-w-[clamp(9rem,29svh,15rem)] rounded-full object-contain drop-shadow-[0_0_40px_rgba(212,175,55,0.15)] md:max-w-[clamp(10rem,calc(100svh_-_10rem),28rem)]"
          />
        </div>

      </div>
    </section>
  );
}