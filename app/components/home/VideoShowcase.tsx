const videos = [
  {
    src: "/videos/tattoo-01.mp4",
    title: "Tattoo showcase",
  },
  {
    src: "/videos/tattoo-02.mp4",
    title: "Tattoo artistry",
  },
];

export default function VideoShowcase() {
  return (
    <section className="border-y border-white/10 bg-surface">
      <div className="mx-auto grid max-w-7xl gap-7 px-5 py-12 md:grid-cols-[1fr_1.3fr] md:items-center md:gap-14 md:py-16 lg:px-10">

        {/* Section Introduction */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Beyond the Ink
          </p>

          <h2 className="mt-3 font-display text-4xl text-white md:text-5xl">
            Art in motion.
          </h2>

          <p className="mt-4 max-w-md leading-relaxed text-neutral-400">
            A closer look at the details, creativity and expression
            behind the ink.
          </p>
        </div>

        {/* Video Gallery */}
        <div className="mx-auto grid w-full max-w-xl grid-cols-2 gap-3 sm:gap-5">
          {videos.map(({ src, title }) => (
            <div
              key={src}
              className="overflow-hidden rounded-xl border border-white/10 bg-black transition-colors hover:border-gold/40"
            >
              <video
                controls
                playsInline
                preload="metadata"
                aria-label={title}
                className="aspect-[9/16] w-full object-cover"
              >
                <source src={src} type="video/mp4" />
                Your browser does not support video playback.
              </video>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}