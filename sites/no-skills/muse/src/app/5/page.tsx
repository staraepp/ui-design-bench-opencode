import Link from "next/link";

const logos=["Acme Corp","Northbeam","Helios","Framecast","Loop Labs","Meridian"];
const stats=[["120k+","teams & individuals"],["4.9/5","average rating"],["38%","less time searching"],["SOC 2","Type II certified"]];
const features=[
  ["⌘K"+" Recall","Natural-language search across every note, doc and meeting. Answers in 0.4s with citations.","bg-indigo-600"],
  ["✦ Auto-linking","Entities, projects and decisions connect automatically. Zero filing, zero tagging tax.","bg-violet-600"],
  ["◉ Graph analytics","See which ideas actually compound. Surface orphans, duplicates and stale assumptions.","bg-cyan-600"],
  ["⬢ Team brain","Shared vaults with permissions, comments and decision logs your whole org can query.","bg-emerald-600"],
  ["⇄ Integrations","Slack, Notion, Obsidian, Google Drive, PDFs, voice. Import once, query everywhere.","bg-amber-600"],
  ["🔒 Local-first security","End-to-end encrypted sync, SSO/SAML, audit logs and EU data residency on Enterprise.","bg-rose-600"],
];
export default function Page5(){
  return (
  <div className="min-h-screen bg-[#f6f7f9] font-sans text-zinc-900 antialiased selection:bg-indigo-600 selection:text-white">
    <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-[#f6f7f9]/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
        <Link href="/" className="flex items-center gap-2 font-bold tracking-tight"><span className="flex h-8 w-8 items-center justify-center rounded-[9px] bg-zinc-950 text-white text-sm">◉</span>Synapse</Link>
        <nav className="hidden items-center gap-7 text-sm text-zinc-600 lg:flex"><a href="#product" className="hover:text-zinc-950">Product</a><a href="#features" className="hover:text-zinc-950">Features</a><a href="#pricing" className="hover:text-zinc-950">Pricing</a><a href="#security" className="hover:text-zinc-950">Security</a></nav>
        <div className="flex items-center gap-2 text-sm"><a href="#pricing" className="hidden px-3 py-2 font-medium hover:text-zinc-950 sm:block">Sign in</a><a href="#pricing" className="rounded-lg bg-zinc-950 px-4 py-2 font-semibold text-white shadow-sm hover:bg-indigo-600">Start free</a></div>
      </div>
    </header>

    <section className="mx-auto max-w-6xl px-6 pb-10 pt-16 text-center sm:pt-20">
      <p className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-600 shadow-sm"><span className="rounded-full bg-indigo-600 px-1.5 py-0.5 text-[10px] font-bold text-white">NEW</span> Recall 3.0 — answers with citations →</p>
      <h1 className="mx-auto mt-6 max-w-3xl text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl">The second brain<br/>for teams that <span className="text-indigo-600">ship</span>.</h1>
      <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-zinc-600">Synapse turns every note, meeting and doc into a queryable knowledge graph — so anyone can find what was decided, why, and by whom. In seconds.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm font-semibold">
        <a href="#pricing" className="rounded-xl bg-indigo-600 px-7 py-3.5 text-white shadow-lg shadow-indigo-600/25 hover:bg-indigo-700">Start free — no card required</a>
        <a href="#product" className="rounded-xl border border-zinc-300 bg-white px-7 py-3.5 shadow-sm hover:border-zinc-400">Book a demo →</a>
      </div>
      <p className="mt-4 text-xs text-zinc-500">Free for up to 10 seats · SOC 2 Type II · GDPR ready</p>
    </section>

    {/* Dashboard mock */}
    <section id="product" className="mx-auto max-w-6xl px-6 pb-14">
      <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-[0_40px_90px_rgba(15,23,42,0.14)]">
        <div className="flex items-center gap-2 border-b border-zinc-100 px-4 py-2.5 text-xs text-zinc-500"><span className="flex gap-1.5"><i className="block h-2.5 w-2.5 rounded-full bg-rose-400"/><i className="block h-2.5 w-2.5 rounded-full bg-amber-400"/><i className="block h-2.5 w-2.5 rounded-full bg-emerald-400"/></span><span className="mx-auto rounded-md bg-zinc-100 px-3 py-1">app.synapse.io/graph</span><span className="hidden sm:block">⌘K to search</span></div>
        <div className="grid text-left md:grid-cols-[200px_1fr_280px]">
          <aside className="hidden border-r border-zinc-100 p-4 text-sm md:block">
            <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Vault</p>
            {[["Product decisions",42,true],["Research",128,false],["Meetings",86,false],["Roadmap Q3",17,false]].map(([l,c,a])=>(
              <div key={l as string} className={`mt-1 flex justify-between rounded-lg px-2.5 py-2 ${a?"bg-indigo-50 font-semibold text-indigo-700":"text-zinc-600"}`}><span>{l}</span><span className="text-xs text-zinc-400">{c}</span></div>
            ))}
            <p className="mt-6 text-[10px] font-bold uppercase tracking-wider text-zinc-400">Health</p>
            <div className="mt-2 rounded-xl bg-zinc-50 p-3"><p className="text-2xl font-bold">94<span className="text-sm text-zinc-400">/100</span></p><p className="text-xs text-zinc-500">Graph connectivity · +6 this week</p><div className="mt-2 h-1.5 rounded-full bg-zinc-200"><div className="h-full w-[94%] rounded-full bg-emerald-500"/></div></div>
          </aside>
          <main className="p-5">
            <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-bold">Product decisions</h3><span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">● Synced</span></div>
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-sm text-zinc-500"><span>⌕</span><span className="flex-1 truncate">“Why did we move onboarding to day 1?”</span><kbd className="rounded bg-white px-1.5 py-0.5 text-[10px] shadow-sm">⌘K</kbd></div>
            <div className="mt-4 rounded-xl border border-indigo-100 bg-indigo-50/60 p-4">
              <p className="text-xs font-bold text-indigo-700">✦ RECALL ANSWER</p>
              <p className="mt-1.5 text-sm leading-relaxed">You moved onboarding to day 1 to cut time-to-first-value from 3 days to 4 hours. <span className="text-zinc-500">(Decision · Mar 4 · Ana, Jonas)</span></p>
              <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] font-medium"><span className="rounded-full bg-white px-2 py-1 shadow-sm">Source: Roadmap Q3</span><span className="rounded-full bg-white px-2 py-1 shadow-sm">+2 linked notes</span><span className="rounded-full bg-white px-2 py-1 shadow-sm">Confidence 98%</span></div>
            </div>
            <div className="mt-4 space-y-2">{[["Pricing page — copy v4 approved","Ana · 2h ago"],["Interview insights: onboarding friction","Jonas · Yesterday"]].map(([t,m])=>(
              <div key={t} className="flex items-center gap-3 rounded-xl border border-zinc-100 px-3 py-2.5 text-sm hover:bg-zinc-50"><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-100">▤</span><span className="flex-1 font-medium">{t}</span><span className="text-xs text-zinc-400">{m}</span></div>
            ))}</div>
          </main>
          <aside className="hidden border-l border-zinc-100 bg-zinc-50/60 p-4 text-sm lg:block">
            <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Connected notes</p>
            {["Activation funnel analysis","Onboarding experiment #12","Pricing hypothesis — Mar"].map(x=><div key={x} className="mt-2 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-[13px] font-medium shadow-sm">{x}</div>)}
            <p className="mt-5 text-[10px] font-bold uppercase tracking-wider text-zinc-400">Team activity</p>
            <div className="mt-2 space-y-2 text-[13px] text-zinc-600"><p><b className="text-zinc-900">Ana</b> linked 6 notes</p><p><b className="text-zinc-900">Jonas</b> asked Recall ×3</p></div>
          </aside>
        </div>
      </div>
      <div className="mt-10 grid grid-cols-2 gap-6 text-center sm:grid-cols-4">
        {stats.map(([n,l])=><div key={l}><p className="text-3xl font-bold tracking-tight">{n}</p><p className="mt-1 text-sm text-zinc-500">{l}</p></div>)}
      </div>
      <p className="mt-10 text-center text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">Trusted by knowledge teams at</p>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-lg font-bold text-zinc-400">{logos.map(l=><span key={l}>{l}</span>)}</div>
    </section>

    <section id="features" className="border-y border-zinc-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="max-w-xl text-3xl font-bold tracking-tight sm:text-4xl">Everything your team knows, <span className="text-indigo-600">one query away.</span></h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(([t,d,c])=>(
            <article key={t} className="rounded-2xl border border-zinc-200 bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-lg">
              <span className={`flex h-10 w-10 items-center justify-center rounded-xl text-white ${c}`}>{t.split(" ")[0]}</span>
              <h3 className="mt-4 font-bold">{t.slice(t.indexOf(" ")+1)}</h3><p className="mt-1.5 text-sm leading-relaxed text-zinc-600">{d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section id="pricing" className="mx-auto max-w-6xl px-6 py-16">
      <div className="text-center"><h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Simple pricing, serious recall</h2><p className="mt-3 text-zinc-600">Start free. Upgrade when your graph does.</p></div>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {[["Starter","$0","For your first 1,000 notes",["Unlimited capture","Recall (100/mo)","All devices"],false],["Pro","$8 / user / mo","For individuals & small teams",["Unlimited notes & recall","Auto-linking + graph","Slack · Notion · Obsidian"],true],["Enterprise","Custom","For org-wide second brains",["SSO / SAML & SCIM","Audit logs & DLP","EU residency · SLA 99.99%"],false]].map(([name,price,desc,feats,hot])=>(
          <article key={name as string} className={`relative rounded-2xl p-7 ${hot?"bg-zinc-950 text-white shadow-2xl":"border border-zinc-200 bg-white"}`}>
            {hot?<span className="absolute -top-3 left-6 rounded-full bg-indigo-600 px-3 py-1 text-xs font-bold text-white">MOST POPULAR</span>:null}
            <h3 className="font-bold">{name}</h3><p className={`mt-1 text-sm ${hot?"text-zinc-400":"text-zinc-500"}`}>{desc}</p>
            <p className="mt-5 text-4xl font-bold tracking-tight">{price}</p>
            <ul className="mt-6 space-y-2.5 text-sm">{(feats as string[]).map(f=><li key={f} className="flex gap-2"><span className={hot?"text-emerald-400":"text-indigo-600"}>✓</span>{f}</li>)}</ul>
            <a href="#pricing" className={`mt-8 block rounded-xl py-3 text-center text-sm font-semibold ${hot?"bg-indigo-600 text-white hover:bg-indigo-500":"border border-zinc-300 hover:bg-zinc-50"}`}>{hot?"Start 14-day trial":"Get started"}</a>
          </article>
        ))}
      </div>
      <p id="security" className="mt-8 text-center text-xs text-zinc-500">SOC 2 Type II · GDPR · E2E encrypted · Your data is never used to train models</p>
    </section>

    <section className="border-t border-zinc-200 bg-white">
      <div className="mx-auto max-w-3xl px-6 py-16 text-center">
        <blockquote><p className="text-2xl font-semibold leading-snug tracking-tight">“Synapse replaced our wiki, our meeting notes and three Slack threads. Recall is now the first thing new hires open.”</p><footer className="mt-4 text-sm text-zinc-500">Head of Product, 240-person SaaS</footer></blockquote>
        <a href="#pricing" className="mt-8 inline-block rounded-xl bg-zinc-950 px-8 py-3.5 text-sm font-semibold text-white hover:bg-indigo-600">Start your team’s second brain →</a>
      </div>
    </section>
    <footer className="border-t border-zinc-200 py-8 text-center text-xs text-zinc-500">Synapse — Iteration 5 of 5 · Product &nbsp;·&nbsp; <Link href="/1" className="font-semibold text-indigo-600 underline">Back to Editorial →</Link></footer>
  </div>);
}
