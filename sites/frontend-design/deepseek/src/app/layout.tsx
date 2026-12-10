import type { Metadata } from "next";
import { VersionSwitcher } from "@/components/version-switcher";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trellis — five directions for a second brain",
  description:
    "Five landing page design directions for Trellis, a note-taking app that connects what you write.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        {children}
        <VersionSwitcher />
      </body>
    </html>
  );
}
