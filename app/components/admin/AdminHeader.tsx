"use client";

import Image from "next/image";
import Link from "next/link";
import { LogOut, Loader2 } from "lucide-react";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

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

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 md:h-20 md:px-8">

        <Link
          href="/admin"
          className="flex min-w-0 items-center gap-3"
        >
          <Image
            src="/images/logo.png"
            alt="Ink by Sajan"
            width={42}
            height={42}
            className="size-9 shrink-0 rounded-full md:size-11"
          />

          <span className="whitespace-nowrap font-display text-sm tracking-wide md:text-lg">
            INK <span className="text-gold">BY SAJAN</span>
          </span>
        </Link>

        <button
          type="button"
          onClick={handleLogout}
          disabled={loading}
          className="flex shrink-0 items-center gap-2 rounded-md border border-white/10 px-3 py-2 text-sm text-neutral-300 transition hover:border-gold hover:text-gold disabled:opacity-50"
        >
          {loading ? (
            <Loader2 size={17} className="animate-spin" />
          ) : (
            <LogOut size={17} />
          )}

          Logout
        </button>

      </div>

      {error && (
        <p role="alert" className="px-4 pb-3 text-sm text-red-400">
          {error}
        </p>
      )}

    </header>
  );
}