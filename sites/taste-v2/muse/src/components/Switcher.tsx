"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const ITEMS = [
  { n: 1, label: "Centred", href: "/1" },
  { n: 2, label: "Editorial", href: "/2" },
  { n: 3, label: "Split", href: "/3" },
  { n: 4, label: "Web", href: "/4" },
  { n: 5, label: "Warm", href: "/5" },
];

export default function Switcher() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const current = ITEMS.find((i) => i.href === pathname);
  const idx = current ? current.n : 1;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
      if (e.key === "ArrowRight") location.href = ITEMS[idx % 5].href;
      if (e.key === "ArrowLeft") location.href = ITEMS[(idx + 3) % 5].href;
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [idx]);

  if (!current) return null;
  const label = ITEMS[idx - 1].label;

  return (
    <div className="fixed bottom-4 inset-x-0 z-[90] flex justify-center px-3 pointer-events-none">
      <nav
        aria-label="Design iterations"
        className="pointer-events-auto flex items-center gap-1 rounded-full bg-neutral-900/92 text-white shadow-2xl shadow-black/30 ring-1 ring-white/15 backdrop-blur px-1.5 py-1.5"
      >
        <a
          href={ITEMS[(idx + 3) % 5].href}
          aria-label="Previous iteration"
          className="grid h-11 w-11 place-items-center rounded-full hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </a>

        {open ? (
          <>
            {ITEMS.map((i) => (
              <a
                key={i.n}
                href={i.href}
                aria-current={i.n === idx ? "page" : undefined}
                className={`flex h-11 items-center gap-1.5 rounded-full px-3.5 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-white ${
                  i.n === idx ? "bg-white text-neutral-900" : "hover:bg-white/10"
                }`}
              >
                <span className="font-mono text-xs opacity-70">{i.n}</span>
                <span className="hidden sm:inline">{i.label}</span>
                <span className="sm:hidden">{i.label.slice(0, 3)}</span>
              </a>
            ))}
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Collapse iteration switcher"
              aria-expanded={open}
              className="grid h-11 w-11 place-items-center rounded-full hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 3l8 8M11 3l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-label={`Iteration ${idx} of 5: ${label}. Open switcher`}
            className="flex h-11 items-center gap-2.5 rounded-full px-4 text-sm font-medium hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white transition-colors"
          >
            <span className="grid grid-cols-2 gap-[3px]" aria-hidden="true">
              {[0, 1, 2, 3].map((k) => (
                <span key={k} className="h-[5px] w-[5px] rounded-[2px] bg-lime-200" />
              ))}
            </span>
            <span>
              <span className="font-mono text-xs text-white/60">{idx}/5</span>{" "}
              {label}
            </span>
            <span className="text-white/50 text-xs hidden md:inline">· switch design</span>
          </button>
        )}

        <a
          href={ITEMS[idx % 5].href}
          aria-label="Next iteration"
          className="grid h-11 w-11 place-items-center rounded-full hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </a>
      </nav>
    </div>
  );
}
