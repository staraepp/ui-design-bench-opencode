import type { Metadata } from "next";
import { Geist, Geist_Mono, Fraunces, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import Switcher from "@/components/Switcher";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], style: ["normal", "italic"] });
const schibsted = Schibsted_Grotesk({ variable: "--font-schibsted", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Second Brain — a note-taking app that remembers with you",
  description:
    "Second Brain is a note-taking app for people who write to think. Capture a thought in one line, let related notes link themselves, and ask for a note in your own words.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} ${schibsted.variable}`}>
      <body className="antialiased">
        {children}
        <Switcher />
      </body>
    </html>
  );
}
