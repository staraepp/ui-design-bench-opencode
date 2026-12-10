import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Bodoni_Moda, Jost } from "next/font/google";

export const metadata: Metadata = {
  title: "Trellis — Celestial atlas",
  description:
    "A celestial-atlas direction for Trellis, a note-taking app that charts the connections between ideas.",
};

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-bodoni",
  style: ["normal", "italic"],
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
});

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className={`${bodoni.variable} ${jost.variable}`}>{children}</div>
  );
}
