import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import LoginForm from "@/app/components/admin/LoginForm";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLoginPage() {
  return (
    <main className="relative flex h-dvh w-full overflow-x-hidden overflow-y-auto bg-dark px-4 py-4">
      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.10),transparent_65%)]" />

      {/* Login Container */}
      <div className="relative m-auto w-full max-w-sm">
        {/* Logo and Heading */}
        <div className="mb-5 text-center [@media(max-height:600px)]:mb-3">
          <Image
            src="/images/logo.png"
            alt="Ink by Sajan"
            width={100}
            height={100}
            priority
            className="mx-auto size-20 rounded-full md:size-24 [@media(max-height:600px)]:size-14"
          />

          <h1 className="mt-3 font-display text-2xl text-white md:text-3xl">
            Welcome back.
          </h1>

          <p className="mt-1.5 text-sm text-neutral-400">
            Sign in to manage your appointments.
          </p>
        </div>

        {/* Login Form */}
        <div className="rounded-xl border border-white/10 bg-surface p-5 md:p-6 [@media(max-height:600px)]:p-4 [@media(max-height:600px)]:[&_form]:space-y-3">
          <LoginForm />
        </div>

        {/* Return Link */}
        <div className="mt-4 text-center">
          <Link
            href="/"
            className="text-sm text-neutral-400 transition-colors hover:text-gold"
          >
            Return to website
          </Link>
        </div>
      </div>
    </main>
  );
}
