import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Archivo, Chivo_Mono } from "next/font/google";

export const metadata: Metadata = {
  title: "Trellis — Instrument",
  description:
    "A precision-instrument direction for Trellis, a fast, plain-text note-taking app.",
};

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

const chivoMono = Chivo_Mono({
  subsets: ["latin"],
  variable: "--font-chivo-mono",
  display: "swap",
});

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className={`${archivo.variable} ${chivoMono.variable}`}>
      {children}
    </div>
  );
}
