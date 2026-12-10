"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

const DESIGNS = [
  { n: 1, name: "Constellation" },
  { n: 2, name: "Commonplace" },
  { n: 3, name: "Garden" },
  { n: 4, name: "Plain text" },
  { n: 5, name: "Memory palace" },
];

export default function DesignSwitcher() {
  const pathname = usePathname();
  const router = useRouter();
  const current = DESIGNS.find((d) => pathname === `/${d.n}`)?.n ?? null;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (
        t &&
        (t.tagName === "INPUT" ||
          t.tagName === "TEXTAREA" ||
          t.tagName === "SELECT" ||
          t.isContentEditable)
      )
        return;
      const n = Number(e.key);
      if (Number.isInteger(n) && n >= 1 && n <= 5) router.push(`/${n}`);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router]);

  return (
    <nav
      aria-label="Switch landing page design"
      className="fixed bottom-4 left-1/2 z-[100] -translate-x-1/2"
    >
      <div className="flex items-center gap-1 rounded-full bg-[#101828] p-1.5 text-white shadow-[0_12px_40px_rgba(16,24,40,0.45)] ring-1 ring-white/20">
        <span className="hidden px-2 text-[12px] font-medium text-white/60 sm:block">
          Design
        </span>
        {current !== null && current > 1 && (
          <Link
            href={`/${current - 1}`}
            aria-label={`Previous design, ${current - 1}`}
            className="flex h-8 w-8 items-center justify-center rounded-full text-lg leading-none text-white/80 hover:bg-white/10 hover:text-white"
          >
            ‹
          </Link>
        )}
        {DESIGNS.map((d) => {
          const active = d.n === current;
          return (
            <Link
              key={d.n}
              href={`/${d.n}`}
              aria-current={active ? "page" : undefined}
              aria-label={`Design ${d.n}: ${d.name}`}
              title={`${d.n} · ${d.name}`}
              className={
                active
                  ? "flex h-8 min-w-8 items-center justify-center rounded-full bg-[#f2b705] px-2 text-sm font-bold text-[#14213d]"
                  : "flex h-8 min-w-8 items-center justify-center rounded-full px-2 text-sm font-semibold text-white/85 hover:bg-white/10 hover:text-white"
              }
            >
              {d.n}
            </Link>
          );
        })}
        {current !== null && current < 5 && (
          <Link
            href={`/${current + 1}`}
            aria-label={`Next design, ${current + 1}`}
            className="flex h-8 w-8 items-center justify-center rounded-full text-lg leading-none text-white/80 hover:bg-white/10 hover:text-white"
          >
            ›
          </Link>
        )}
        <span className="hidden pr-2 pl-1 text-[11px] text-white/40 lg:block">
          keys 1–5
        </span>
      </div>
    </nav>
  );
}
