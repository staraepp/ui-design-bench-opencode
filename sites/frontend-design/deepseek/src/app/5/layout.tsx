import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DM_Sans, Unbounded } from "next/font/google";

export const metadata: Metadata = {
  title: "Trellis — Memory palace",
  description:
    "A memory-palace direction for Trellis, a second brain with a floor plan.",
};

const unbounded = Unbounded({
  subsets: ["latin"],
  variable: "--font-unbounded",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className={`${unbounded.variable} ${dmSans.variable}`}>{children}</div>
  );
}
