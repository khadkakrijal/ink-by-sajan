import Link from "next/link";

export default function BookingCTA() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-12 md:pb-20 lg:px-10">
      <div className="rounded-lg border border-gold/35 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.14),transparent_75%)] px-5 py-10 text-center md:py-14">
        <h2 className="font-display text-4xl md:text-5xl">Let's create something.</h2>
        <p className="mx-auto mt-4 max-w-md text-neutral-300">Tell us about the tattoo you have in mind and start your enquiry.</p>
        <Link href="/booking" className="mt-6 inline-flex rounded-sm bg-gold px-7 py-4 text-sm font-bold text-black hover:bg-gold-light">Book a tattoo</Link>
      </div>
    </section>
  );
}
