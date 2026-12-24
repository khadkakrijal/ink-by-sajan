import { LockKeyhole } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FaInstagram } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-white/10 bg-surface pb-[calc(6rem+env(safe-area-inset-bottom))] md:pb-10"
    >
      <div className="mx-auto max-w-7xl px-5 pt-10 lg:px-10">
        <div className="flex flex-col justify-between gap-7 sm:flex-row sm:items-center">
          {/* Logo and Brand */}
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/images/logo.png"
              alt="Ink by Sajan"
              width={48}
              height={48}
              className="rounded-full"
            />

            <div>
              <p className="font-display text-xl text-gold">Ink by Sajan</p>

              <p className="text-xs text-neutral-400">Tattoo & Custom Art</p>
            </div>
          </Link>

          {/* Footer Navigation */}
          <div className="flex flex-wrap gap-5 text-sm text-neutral-300">
            <Link href="/portfolio" className="hover:text-gold">
              Portfolio
            </Link>

            <Link href="/#about" className="hover:text-gold">
              About
            </Link>

            <Link href="/booking" className="hover:text-gold">
              Booking Enquiries
            </Link>
            <a
              href="https://www.instagram.com/inkbysajan/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-neutral-400 transition hover:text-gold"
            >
              <FaInstagram className="h-4 w-4" />
              Instagram
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
          <p className="text-xs text-neutral-500">
            © 2026 Ink by Sajan. All rights reserved.
          </p>

          <Link
            href="/admin/login"
            className="inline-flex items-center gap-1.5 text-xs text-neutral-500 transition-colors hover:text-gold"
          >
            <LockKeyhole size={13} />
            Artist Login
          </Link>
        </div>
      </div>
    </footer>
  );
}
