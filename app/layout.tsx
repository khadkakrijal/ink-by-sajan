import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Ink by Sajan | Tattoo & Custom Art",
    template: "%s | Ink by Sajan",
  },
  description:
    "Explore fine line tattoos, lettering and custom tattoo art by Ink by Sajan.",
  icons: {
    icon: "/favicon.ico",
    apple: "/icons/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <body
        className={`${geist.variable} min-h-dvh bg-dark font-sans text-white antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
