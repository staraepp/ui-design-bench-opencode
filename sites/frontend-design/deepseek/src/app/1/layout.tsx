import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Archivo, Bitter, Courier_Prime } from "next/font/google";

export const metadata: Metadata = {
  title: "Trellis — Slip-box",
  description:
    "A card-catalogue direction for Trellis, a note-taking app for ideas that connect.",
};

const bitter = Bitter({
  subsets: ["latin"],
  variable: "--font-bitter",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

const courier = Courier_Prime({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-courier",
  display: "swap",
});

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className={`${bitter.variable} ${archivo.variable} ${courier.variable}`}>
      {children}
    </div>
  );
}
