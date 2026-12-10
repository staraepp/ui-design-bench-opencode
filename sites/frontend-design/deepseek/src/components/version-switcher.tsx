"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import styles from "./version-switcher.module.css";

const DIRECTIONS = [
  { number: 1, name: "Card catalogue" },
  { number: 2, name: "Celestial atlas" },
  { number: 3, name: "Herbarium" },
  { number: 4, name: "Instrument" },
  { number: 5, name: "Memory palace" },
];

export function VersionSwitcher() {
  const pathname = usePathname();
  const current = Number(pathname.split("/")[1]) || 1;
  const previous = current === 1 ? 5 : current - 1;
  const next = current === 5 ? 1 : current + 1;
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    function onPointerDown(event: PointerEvent) {
      if (!wrapRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <div className={styles.wrap} ref={wrapRef}>
      <nav className={styles.switcher} aria-label="Switch design direction">
        <button
          type="button"
          className={styles.choose}
          aria-expanded={open}
          aria-controls="design-menu"
          aria-label={`Choose design direction, currently ${current} of 5`}
          onClick={() => setOpen((value) => !value)}
        >
          <span className={styles.grid} aria-hidden="true" />
          <span className={styles.current}>
            {String(current).padStart(2, "0")}
            <span className={styles.total}>/05</span>
          </span>
          <svg
            className={styles.chevron}
            viewBox="0 0 10 6"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M1 5L5 1L9 5"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
        </button>

        {open && (
          <div className={styles.panel} id="design-menu">
            <p className={styles.panelTitle}>Design direction</p>
            {DIRECTIONS.map((direction) => (
              <Link
                key={direction.number}
                href={`/${direction.number}`}
                className={styles.option}
                aria-current={direction.number === current ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                <span className={styles.optionNumber}>
                  {String(direction.number).padStart(2, "0")}
                </span>
                <span className={styles.optionName}>{direction.name}</span>
                <span className={styles.optionMark} aria-hidden="true">
                  {direction.number === current ? "●" : ""}
                </span>
              </Link>
            ))}
          </div>
        )}

        <span className={styles.divider} aria-hidden="true" />

        <Link
          href={`/${previous}`}
          className={styles.arrow}
          aria-label={`Previous design: ${DIRECTIONS[previous - 1].name}`}
        >
          <span aria-hidden="true">&larr;</span>
        </Link>
        <Link
          href={`/${next}`}
          className={styles.arrow}
          aria-label={`Next design: ${DIRECTIONS[next - 1].name}`}
        >
          <span aria-hidden="true">&rarr;</span>
        </Link>
      </nav>
    </div>
  );
}
