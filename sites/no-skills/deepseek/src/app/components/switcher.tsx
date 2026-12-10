"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const iterations = [
  { n: 1, name: "Quiet editorial" },
  { n: 2, name: "Midnight network" },
  { n: 3, name: "Paper playground" },
  { n: 4, name: "Swiss system" },
  { n: 5, name: "Soft aurora" },
];

function isEditableTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    target.isContentEditable
  );
}

export default function Switcher() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(true);

  const active =
    iterations.find((iteration) => pathname === `/${iteration.n}`)?.n ?? 0;
  const activeName =
    iterations.find((iteration) => iteration.n === active)?.name ?? "Preview";

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (isEditableTarget(event.target)) return;

      if (/^[1-5]$/.test(event.key)) {
        event.preventDefault();
        router.push(`/${event.key}`);
        return;
      }

      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        const current = active || 1;
        const next =
          event.key === "ArrowRight"
            ? current === 5
              ? 1
              : current + 1
            : current === 1
              ? 5
              : current - 1;
        router.push(`/${next}`);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active, router]);

  if (!open) {
    return (
      <div className="fixed inset-x-0 bottom-5 z-[100] flex justify-center px-4 print:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group flex items-center gap-2 rounded-full border border-white/15 bg-[#101010]/90 px-4 py-2.5 text-xs font-medium text-white shadow-[0_12px_40px_-8px_rgba(0,0,0,0.6)] backdrop-blur-xl transition hover:bg-[#1a1a1a]"
          aria-label="Open design iteration switcher"
        >
          <span className="flex gap-1" aria-hidden="true">
            {iterations.map((iteration) => (
              <span
                key={iteration.n}
                className={`h-1.5 w-1.5 rounded-full ${
                  iteration.n === active ? "bg-white" : "bg-white/30"
                }`}
              />
            ))}
          </span>
          <span>
            Design {active || 1}
            <span className="text-white/40">/5</span>
          </span>
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            aria-hidden="true"
            className="text-white/50"
          >
            <path
              d="M2 7.5 6 3.5l4 4"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    );
  }

  return (
    <div className="fixed inset-x-0 bottom-5 z-[100] flex justify-center px-4 print:hidden">
      <nav
        aria-label="Design iteration switcher"
        className="flex items-center gap-1.5 rounded-full border border-white/15 bg-[#101010]/90 p-1.5 text-white shadow-[0_16px_50px_-10px_rgba(0,0,0,0.65)] backdrop-blur-xl"
      >
        <span className="ml-2 hidden items-center gap-2 pr-1 sm:flex">
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            aria-hidden="true"
            className="text-white/45"
          >
            <circle cx="3" cy="3" r="1.6" fill="currentColor" />
            <circle cx="11" cy="3.5" r="1.2" fill="currentColor" />
            <circle cx="6.5" cy="8" r="1.4" fill="currentColor" />
            <circle cx="11.5" cy="11" r="1" fill="currentColor" />
            <path
              d="M4.2 4 5.8 7m1.3 1.4L10.5 10M3.8 3.2 9.8 3.4"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
            />
          </svg>
          <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-white/45">
            Design
          </span>
        </span>

        <div className="flex items-center gap-1">
          {iterations.map((iteration) => {
            const isActive = iteration.n === active;
            return (
              <Link
                key={iteration.n}
                href={`/${iteration.n}`}
                title={`${iteration.n} — ${iteration.name}`}
                aria-label={`Design iteration ${iteration.n}: ${iteration.name}`}
                aria-current={isActive ? "page" : undefined}
                className={`flex h-8 w-8 items-center justify-center rounded-full text-[12px] font-semibold transition ${
                  isActive
                    ? "bg-white text-[#111] shadow-sm"
                    : "text-white/60 hover:bg-white/10 hover:text-white"
                }`}
              >
                {iteration.n}
              </Link>
            );
          })}
        </div>

        <span className="mx-1 hidden h-4 w-px bg-white/15 sm:block" />

        <span className="hidden min-w-[112px] text-[11px] text-white/55 md:block">
          {activeName}
        </span>

        <div className="flex items-center gap-0.5">
          <button
            type="button"
            onClick={() => {
              const current = active || 1;
              router.push(`/${current === 1 ? 5 : current - 1}`);
            }}
            className="flex h-8 w-7 items-center justify-center rounded-full text-white/50 transition hover:bg-white/10 hover:text-white"
            aria-label="Previous design iteration"
          >
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
              <path
                d="M8 2.5 4 6.5l4 4"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => {
              const current = active || 1;
              router.push(`/${current === 5 ? 1 : current + 1}`);
            }}
            className="flex h-8 w-7 items-center justify-center rounded-full text-white/50 transition hover:bg-white/10 hover:text-white"
            aria-label="Next design iteration"
          >
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
              <path
                d="M5 2.5l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setOpen(false)}
          className="flex h-8 w-8 items-center justify-center rounded-full text-white/35 transition hover:bg-white/10 hover:text-white"
          aria-label="Collapse design switcher"
        >
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
            <path
              d="M2.5 5 6.5 9l4-4"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </nav>
    </div>
  );
}
