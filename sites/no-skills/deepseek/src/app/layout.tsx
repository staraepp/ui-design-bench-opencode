import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Switcher from "./components/switcher";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Lattice — Your second brain",
    template: "%s — Lattice",
  },
  description:
    "Lattice is a second brain for people who think in connections. Capture notes, link ideas, and remember everything that matters.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Switcher />
      </body>
    </html>
  );
}
