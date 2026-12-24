import type { Metadata } from "next";

import AvailabilityManager from "@/app/components/admin/AvailabilityManager";

export const metadata: Metadata = {
  title: "Manage Availability",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AvailabilityPage() {
  return (
    <div className="w-full space-y-8">
      <div>
        <h1 className="font-display text-3xl md:text-4xl">
          Manage availability.
        </h1>

        <p className="mt-3 max-w-xl text-sm leading-relaxed text-neutral-400">
          Set your available dates and working hours. Published time slots will
          appear automatically on your customer booking page.
        </p>
      </div>

      <AvailabilityManager />
    </div>
  );
}
