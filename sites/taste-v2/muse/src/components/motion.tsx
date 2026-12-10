"use client";

import { useEffect, useRef, useState } from "react";

/** counter-rolls moment: digits roll up once when the row comes on screen. */
export function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - t0) / 900);
          setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);
  return (
    <span ref={ref}>
      {n.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

/** peek-list: rows on the left, a frame on the right that follows the pointer / focus / tap. */
export function PeekList({ rows, frames }: { rows: React.ReactNode[]; frames: React.ReactNode[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-start">
      <ul>
        {rows.map((row, i) => (
          <li
            key={i}
            tabIndex={0}
            role="button"
            aria-pressed={active === i}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
            className={`cursor-pointer border-t border-current/15 py-6 outline-none transition-opacity focus-visible:ring-2 focus-visible:ring-[#b44a22] ${
              active === i ? "opacity-100" : "opacity-55 hover:opacity-85"
            }`}
          >
            {row}
          </li>
        ))}
      </ul>
      <div className="relative min-h-[320px]" aria-hidden={active === -1}>
        {frames.map((f, i) => (
          <div key={i} className={`transition-opacity duration-300 ${active === i ? "opacity-100 relative" : "opacity-0 absolute inset-0 pointer-events-none"}`}>
            {f}
          </div>
        ))}
      </div>
    </div>
  );
}
