import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Fraunces, Hanken_Grotesk } from "next/font/google";

export const metadata: Metadata = {
  title: "Trellis — Herbarium",
  description:
    "A herbarium direction for Trellis, a note-taking app where thoughts grow and connect.",
};

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  style: ["normal", "italic"],
  axes: ["SOFT", "WONK", "opsz"],
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className={`${fraunces.variable} ${hanken.variable}`}>{children}</div>
  );
}
