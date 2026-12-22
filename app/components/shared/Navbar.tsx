"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, Home, Images, UserRound } from "lucide-react";

const links = [
  { label: "Home", href: "/", icon: Home },
  { label: "My Work", href: "/portfolio", icon: Images },
  { label: "About", href: "/#about", icon: UserRound },
  { label: "Booking", href: "/booking", icon: CalendarDays },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-dark/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-2 px-3 sm:px-5 md:h-20 lg:px-10">
          {/* Logo and Brand */}
          <Link
            href="/"
            aria-label="Ink by Sajan home"
            className="flex min-w-0 items-center gap-2 md:gap-3"
          >
            <Image
              src="/images/logo.png"
              alt="Ink by Sajan"
              width={48}
              height={48}
              className="size-9 shrink-0 rounded-full sm:size-11 md:size-12"
            />

            <span className="whitespace-nowrap font-display text-[12px] tracking-wider text-white min-[375px]:text-sm md:text-xl">
              INK <span className="text-gold">BY SAJAN</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Desktop navigation"
            className="hidden items-center gap-9 md:flex"
          >
            {links.slice(0, 3).map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`text-sm transition-colors hover:text-gold ${
                  pathname === href ? "text-gold" : "text-neutral-300"
                }`}
              >
                {label}
              </Link>
            ))}

            <Link
              href="/booking"
              className="rounded-md bg-gold px-5 py-3 text-sm font-semibold text-black transition-colors hover:bg-gold-light"
            >
              Book a tattoo
            </Link>
          </nav>

          {/* Mobile Booking Button */}
          <Link
            href="/booking"
            className="inline-flex min-h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-md border border-gold/50 px-3 py-2 text-xs font-semibold text-gold transition-colors hover:bg-gold hover:text-black md:hidden"
          >
            Book now
          </Link>
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-4 border-t border-white/10 bg-dark/95 px-1 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-xl md:hidden"
      >
        {links.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;

          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-14 flex-col items-center justify-center gap-1 rounded-md text-[11px] font-medium transition-colors sm:text-xs ${
                active ? "text-gold" : "text-neutral-400 hover:text-white"
              }`}
            >
              <span
                className={`rounded-xl px-3 py-1 ${active ? "bg-gold/10" : ""}`}
              >
                <Icon size={20} strokeWidth={active ? 2 : 1.6} />
              </span>

              {label}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
