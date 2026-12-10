"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

const items = [
  { n: 1, label: "Editorial", desc: "Paper & serif" },
  { n: 2, label: "Neural", desc: "Dark graph" },
  { n: 3, label: "Brutalist", desc: "Swiss bold" },
  { n: 4, label: "Aurora", desc: "Warm & human" },
  { n: 5, label: "Product", desc: "SaaS dashboard" },
];

export default function Switcher() {
  const pathname = usePathname();
  const router = useRouter();
  const current = parseInt(pathname?.split("/")[1] || "1", 10) || 0;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest("input,textarea")) return;
      if (e.key >= "1" && e.key <= "5") router.push(`/${e.key}`);
      if (e.key === "ArrowRight") router.push(`/${(current % 5) + 1 || 1}`);
      if (e.key === "ArrowLeft") router.push(`/${current <= 1 ? 5 : current - 1}`);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current, router]);

  return (
    <div className="fixed bottom-4 left-1/2 z-[100] -translate-x-1/2 w-[calc(100vw-1.5rem)] max-w-[640px]">
      <div className="flex items-center gap-1 rounded-full bg-zinc-950/95 p-1.5 text-white shadow-2xl shadow-black/40 ring-1 ring-white/20 backdrop-blur-xl">
        <Link href="/" title="All iterations" className="hidden sm:flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-[13px] font-bold hover:bg-white/20" aria-label="All iterations">⌂</Link>
        <Link href={`/${current <= 1 ? 5 : current - 1}`} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full hover:bg-white/15 text-lg" aria-label="Previous">‹</Link>
        <nav className="flex flex-1 items-center justify-center gap-1" aria-label="Design iterations">
          {items.map((it) => {
            const active = current === it.n;
            return (
              <Link key={it.n} href={`/${it.n}`}
                className={`group flex items-center gap-1.5 rounded-full px-2.5 sm:px-3.5 py-2 text-[12px] sm:text-[13px] font-semibold transition ${active ? "bg-white text-zinc-950" : "text-zinc-300 hover:bg-white/10 hover:text-white"}`}>
                <span className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] ${active ? "bg-zinc-950 text-white" : "bg-white/15"}`}>{it.n}</span>
                <span className="hidden md:inline">{it.label}</span>
                <span className="md:hidden">{it.label}</span>
              </Link>
            );
          })}
        </nav>
        <Link href={`/${(current % 5) + 1 || 1}`} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full hover:bg-white/15 text-lg" aria-label="Next">›</Link>
      </div>
      <p className="mt-1.5 text-center text-[10px] tracking-wide text-zinc-500 dark:text-zinc-400">Press <kbd className="rounded bg-zinc-800 px-1 py-0.5 text-white/80">1</kbd>–<kbd className="rounded bg-zinc-800 px-1 py-0.5 text-white/80">5</kbd> or ← → to switch</p>
    </div>
  );
}
