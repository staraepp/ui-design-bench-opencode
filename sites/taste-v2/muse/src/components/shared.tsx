import type { ReactNode } from "react";

export function Arrow({ className = "h-3 w-3" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 12 12" aria-hidden="true">
      <path d="M1 6h8M4.8 2.6 8.2 6l-3.4 3.4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** dealt mark "stack": three stacked slabs, the top one in accent */
export function StackMark({ accent = "#dafa9c", mono = "currentColor" }: { accent?: string; mono?: string }) {
  return (
    <span className="inline-flex flex-col gap-[2.5px]" aria-hidden="true">
      <span className="block h-[3.5px] w-[18px] rounded-[2px]" style={{ background: accent }} />
      <span className="block h-[3.5px] w-[18px] rounded-[2px]" style={{ background: mono }} />
      <span className="block h-[3.5px] w-[18px] rounded-[2px]" style={{ background: mono, opacity: 0.55 }} />
    </span>
  );
}

export function Logo({ accent, mono, nameClass = "" }: { accent?: string; mono?: string; nameClass?: string }) {
  return (
    <a href="#top" className="flex items-center gap-2.5 min-h-11 focus-visible:outline-2 focus-visible:outline-current rounded-sm">
      <StackMark accent={accent} mono={mono} />
      <span className={`whitespace-nowrap text-[17px] font-semibold tracking-tight ${nameClass}`}>Second Brain</span>
    </a>
  );
}

export function SkipLink() {
  return (
    <a
      href="#content"
      className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-black"
    >
      Skip to content
    </a>
  );
}

const SOURCES = ["Cherry-picker notes, Mar 2025", "Garden log, tomato bed 2", "Book notes: The Creative Act"];

export function ChatWindow({ dark = true }: { dark?: boolean }) {
  const shell = dark ? "bg-[#171717] text-neutral-100 ring-white/12" : "bg-white text-neutral-900 ring-black/10";
  const side = dark ? "bg-[#101010] text-neutral-400 ring-white/10" : "bg-neutral-50 text-neutral-500 ring-black/10";
  const msg = dark ? "bg-white/[0.07] ring-white/10" : "bg-neutral-100 ring-black/5";
  const chip = dark ? "bg-white/[0.06] ring-white/10 text-neutral-300" : "bg-white ring-black/10 text-neutral-600";
  return (
    <div className={`overflow-hidden rounded-2xl text-left shadow-2xl shadow-black/40 ring-1 ${shell}`}>
      <div className={`flex items-center gap-2 border-b px-4 py-3 ${dark ? "border-white/10" : "border-black/10"}`}>
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" aria-hidden="true" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" aria-hidden="true" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" aria-hidden="true" />
        <span className="ml-3 font-mono text-xs opacity-60">secondbrain.app/notes</span>
      </div>
      <div className="grid sm:grid-cols-[180px_1fr]">
        <aside className={`hidden border-r px-4 py-5 sm:block ${side}`}>
          <p className="font-mono text-[11px] uppercase tracking-widest opacity-60">Inbox</p>
          <ul className="mt-3 space-y-2.5 text-[13px]">
            <li className="font-medium" style={{ color: dark ? "#dafa9c" : "#0d7480" }}>Tomato varieties to try</li>
            <li>Cherry-picker repair</li>
            <li>Gift ideas for Ana</li>
            <li>Meeting, product team</li>
            <li className="opacity-60">Books to re-read</li>
          </ul>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-widest opacity-60">Linked notes</p>
          <ul className="mt-3 space-y-2.5 text-[13px]">
            <li>Garden log</li>
            <li>Seed order, spring</li>
          </ul>
        </aside>
        <div className="px-5 py-6 sm:px-7">
          <div className="ml-auto w-fit max-w-[92%] rounded-2xl rounded-br-md bg-[#dafa9c] px-4 py-2.5 text-sm font-medium text-neutral-900">
            Which tomatoes did I plan for the sunny bed?
          </div>
          <p className="loop-dots mt-4 flex gap-1" aria-hidden="true">
            <span className="h-1.5 w-1.5 rounded-full bg-current opacity-50" />
            <span className="h-1.5 w-1.5 rounded-full bg-current opacity-50" />
            <span className="h-1.5 w-1.5 rounded-full bg-current opacity-50" />
          </p>
          <div className={`loop-a mt-3 rounded-2xl rounded-bl-md px-4 py-3.5 text-sm leading-relaxed ring-1 ${msg}`}>
            <p className="font-mono text-[11px] uppercase tracking-widest opacity-60">3 notes found</p>
            <p className="mt-1.5">
              Sungold and Cherokee Purple for the sunny bed. The garden log says to start both indoors six weeks before the last frost.
            </p>
          </div>
          <div className="loop-b mt-3 flex flex-wrap gap-2">
            {SOURCES.map((s) => (
              <span key={s} className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] ring-1 ${chip}`}>
                <svg className="h-3 w-3" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5h5l3 3v8H4z" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg>
                {s}
              </span>
            ))}
          </div>
          <div className={`mt-5 flex items-center justify-between rounded-full px-4 py-3 text-sm ring-1 ${dark ? "ring-white/15 text-neutral-500" : "ring-black/15 text-neutral-400"}`}>
            <span>Ask your notes a question</span>
            <span className={`grid h-7 w-7 place-items-center rounded-full ${dark ? "bg-[#dafa9c] text-neutral-900" : "bg-neutral-900 text-white"}`} aria-hidden="true">
              <svg className="h-3.5 w-3.5" viewBox="0 0 16 16"><path d="M8 13V3.5M3.8 7.5 8 3.3l4.2 4.2" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DocWindow({ tone = "teal" }: { tone?: "teal" | "dark" | "warm" }) {
  const accent = tone === "teal" ? "#0d7480" : tone === "warm" ? "#b45309" : "#5ab9fc";
  return (
    <div className="overflow-hidden rounded-2xl bg-white text-left text-neutral-900 shadow-2xl shadow-black/15 ring-1 ring-black/10">
      <div className="flex items-center gap-2 border-b border-black/10 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" aria-hidden="true" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" aria-hidden="true" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" aria-hidden="true" />
        <span className="ml-3 font-mono text-xs text-neutral-400">Tomato varieties to try.md</span>
      </div>
      <div className="px-6 py-6 sm:px-8">
        <h3 className="text-xl font-semibold tracking-tight">Tomato varieties to try</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-neutral-600">
          Sungold for the sunny bed — sweet, early, and it keeps producing into September. Cherokee Purple needs the tall stakes by the fence.
        </p>
        <ul className="mt-4 space-y-2.5 text-[15px]">
          <li className="flex items-center gap-2.5"><span className="grid h-5 w-5 place-items-center rounded-md text-white" style={{ background: accent }} aria-hidden="true"><svg className="h-3 w-3" viewBox="0 0 12 12"><path d="m2.5 6.5 2.3 2.3L9.5 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg></span><span className="text-neutral-500 line-through">Order Sungold seed</span></li>
          <li className="flex items-center gap-2.5"><span className="h-5 w-5 rounded-md ring-1 ring-black/20" aria-hidden="true" />Start Cherokee Purple indoors</li>
          <li className="flex items-center gap-2.5"><span className="h-5 w-5 rounded-md ring-1 ring-black/20" aria-hidden="true" />Check the tall stakes by the fence</li>
        </ul>
        <div className="mt-6 border-t border-dashed border-black/15 pt-4">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-neutral-400">Backlinks · 3</p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {["Garden log", "Seed order, spring", "Sunny bed plan"].map((s) => (
              <span key={s} className="rounded-full px-3 py-1.5 font-mono text-[11px] ring-1 ring-black/15" style={{ color: accent }}>{s}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Node graph with pulses running along the links. width/height via viewBox 800x460. */
export function Graph({ stroke = "#5ab9fc", hubLabel = "Tomato varieties", bare = false }: { stroke?: string; hubLabel?: string; bare?: boolean }) {
  const nodes = [
    { x: 400, y: 215, r: 30, hub: true, label: hubLabel },
    { x: 120, y: 80, r: 16, label: "Garden log" },
    { x: 680, y: 70, r: 15, label: "Seed order" },
    { x: 140, y: 350, r: 14, label: "Sunny bed plan" },
    { x: 670, y: 360, r: 17, label: "Preserving notes" },
    { x: 400, y: 60, r: 12, label: "Weather diary" },
    { x: 410, y: 400, r: 13, label: "Compost heat" },
    { x: 250, y: 215, r: 11, label: "" },
    { x: 560, y: 215, r: 11, label: "" },
  ];
  const links: [number, number][] = [[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[0,7],[0,8],[1,5],[4,6],[3,7],[2,8]];
  return (
    <svg viewBox="0 0 800 460" preserveAspectRatio={bare ? "xMidYMid slice" : undefined} className="h-full w-full" role={bare ? "presentation" : "img"} aria-label={bare ? undefined : `Note graph: the note ${hubLabel} linked to garden log, seed order, sunny bed plan and preserving notes`} aria-hidden={bare || undefined}>
      {links.map(([a, b], i) => (
        <g key={i}>
          <line x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y} stroke={stroke} strokeOpacity="0.35" strokeWidth="1.2" />
          <line className="pulse-line" x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y} stroke={stroke} strokeWidth="2" strokeLinecap="round" style={{ animationDelay: `${i * 0.18}s` }} />
        </g>
      ))}
      {nodes.map((n, i) => (
        <g key={i} className="node-breathe" style={{ animationDelay: `${i * 0.35}s` }}>
          <circle cx={n.x} cy={n.y} r={n.r} fill={n.hub ? stroke : "transparent"} fillOpacity={n.hub ? 1 : 0.25} stroke={stroke} strokeWidth="1.6" />
          <circle cx={n.x} cy={n.y} r={Math.max(3, n.r * 0.28)} fill={n.hub ? "#0a0d14" : stroke} />
          {!bare && n.label && (
            <text x={n.x} y={n.y - n.r - 10} textAnchor="middle" fontSize="15" fontWeight={n.hub ? 600 : 400} fill="currentColor" opacity={n.hub ? 1 : 0.75}>
              {n.label}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}

export function FooterColumns({ dark = false, note }: { dark?: boolean; note: ReactNode }) {
  const link = dark ? "text-neutral-400 hover:text-white" : "text-neutral-500 hover:text-neutral-900";
  const col = (h: string, items: string[], href: string) => (
    <div>
      <p className="font-mono text-[11px] font-semibold uppercase tracking-widest opacity-60">{h}</p>
      <ul className="mt-3 space-y-2">
        {items.map((i) => (
          <li key={i}><a href={href} className={`inline-flex min-h-11 items-center text-sm transition-colors ${link}`}>{i}</a></li>
        ))}
      </ul>
    </div>
  );
  return (
    <div className={`border-t ${dark ? "border-white/10" : "border-black/10"} pt-10 pb-28`}>
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed opacity-70">{note}</p>
        </div>
        {col("Product", ["Capture", "Linking", "Asking"], "#features")}
        {col("Company", ["About", "Contact"], "#start")}
        {col("Legal", ["Privacy", "Terms"], "#start")}
      </div>
      <div className="mt-10 flex flex-wrap items-center justify-between gap-3 font-mono text-xs opacity-60">
        <span>© 2026 Second Brain</span>
        <span>Notes stay as Markdown files on your device.</span>
      </div>
    </div>
  );
}
