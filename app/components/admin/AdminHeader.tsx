"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut, Loader2, CalendarDays, CalendarCheck } from "lucide-react";
import { Suspense, useState } from "react";
import { createClient } from "@/lib/supabase/client";

const navigation = [
  {
    label: "Appointments",
    href: "/admin",
    icon: CalendarCheck,
  },
  {
    label: "Availability",
    href: "/admin/availability",
    icon: CalendarDays,
  },
];

function NavigationLinks({ pathname }: { pathname?: string }) {
  return (
    <nav
      aria-label="Admin navigation"
      className="flex w-full items-center gap-2 md:w-auto md:gap-3"
    >
      {navigation.map((item) => {
        const Icon = item.icon;

        const active =
          item.href === "/admin"
            ? pathname === "/admin" || pathname?.startsWith("/admin/bookings/")
            : pathname === item.href || pathname?.startsWith(`${item.href}/`);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`
              flex min-h-11 flex-1 items-center
              justify-center gap-2 whitespace-nowrap
              rounded-md px-3 py-2 text-xs
              font-medium transition
              md:flex-none md:px-4 md:text-sm
              ${
                active
                  ? "bg-gold/10 text-gold"
                  : "text-neutral-400 hover:bg-white/5 hover:text-gold"
              }
            `}
          >
            <Icon size={17} className="shrink-0" />

            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

function AdminNavigation() {
  const pathname = usePathname();

  return <NavigationLinks pathname={pathname} />;
}

export default function AdminHeader() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogout() {
    setLoading(true);
    setError("");

    try {
      const supabase = createClient();

      const { error } = await supabase.auth.signOut({
        scope: "local",
      });

      if (error) {
        setError("Unable to sign out. Please try again.");
        return;
      }

      window.location.replace("/admin/login");
    } catch {
      setError("Unable to sign out. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-dark/95 backdrop-blur-xl">
      <div
        className="
          mx-auto grid max-w-6xl
          grid-cols-[minmax(0,1fr)_auto]
          items-center gap-x-3 gap-y-3
          px-4 py-3
          md:min-h-20
          md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]
          md:px-8 md:py-4
        "
      >
        {/* LOGO */}

        <Link
          href="/admin"
          className="col-start-1 row-start-1 flex min-w-0 items-center gap-2 sm:gap-3"
        >
          <Image
            src="/images/logo.png"
            alt="Ink by Sajan"
            width={44}
            height={44}
            className="size-9 shrink-0 rounded-full md:size-11"
          />

          <span className="truncate font-display text-xs tracking-wide sm:text-sm lg:text-lg">
            INK <span className="text-gold">BY SAJAN</span>
          </span>
        </Link>

        {/* NAVIGATION */}

        <div
          className="
            col-span-2 row-start-2
            w-full border-t border-white/10 pt-3
            md:col-span-1 md:col-start-2
            md:row-start-1 md:w-auto
            md:border-t-0 md:pt-0
          "
        >
          <Suspense fallback={<NavigationLinks />}>
            <AdminNavigation />
          </Suspense>
        </div>

        {/* LOGOUT */}

        <button
          type="button"
          onClick={handleLogout}
          disabled={loading}
          className="
            col-start-2 row-start-1
            flex min-h-10 shrink-0 items-center
            justify-center gap-2 justify-self-end
            whitespace-nowrap rounded-md
            border border-white/10 px-3 py-2
            text-xs text-neutral-300
            transition hover:border-gold
            hover:text-gold disabled:opacity-50
            sm:text-sm md:col-start-3
          "
        >
          {loading ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <LogOut size={16} />
          )}

          {loading ? "Signing out..." : "Logout"}
        </button>
      </div>

      {error && (
        <p
          role="alert"
          className="mx-auto max-w-6xl px-4 pb-3 text-sm text-red-400 md:px-8"
        >
          {error}
        </p>
      )}
    </header>
  );
}
