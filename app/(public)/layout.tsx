import { Suspense } from "react";
import Navbar from "@/app/components/shared/Navbar";
import Footer from "@/app/components/shared/Footer";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-dvh flex-col">
      <Suspense
        fallback={
          <div className="h-[68px] border-b border-white/10 md:h-20" />
        }
      >
        <Navbar />
      </Suspense>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <Footer />
    </div>
  );
}