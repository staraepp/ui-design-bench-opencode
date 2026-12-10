import Link from "next/link";

const rows=[
  ["01","CAPTURE","Write anything. Messily. Fast. Synapse catches it before your brain deletes it to make room for passwords."],
  ["02","CONNECT","No folders. No tags you’ll forget. Synapse links notes by meaning, not by where you filed them in 2019."],
  ["03","RECALL","Ask a question out loud. Get your own words back, with the source attached. Like memory, but reliable."],
];
export default function Page3(){
  return (
  <div className="min-h-screen bg-white font-sans text-black selection:bg-[#ffe600] selection:text-black">
    <header className="flex flex-wrap items-center justify-between gap-3 border-b-[3px] border-black px-5 py-4 sm:px-8">
      <Link href="/" className="text-2xl font-black tracking-tighter">SYNAPSE<span className="bg-[#ffe600] px-1">®</span></Link>
      <nav className="hidden gap-6 text-sm font-bold uppercase md:flex"><a href="#manifesto">Manifesto</a><a href="#how">How</a><a href="#price">Price</a></nav>
      <a href="#price" className="border-[3px] border-black bg-[#ffe600] px-5 py-2 text-sm font-black uppercase shadow-[4px_4px_0_#000] transition hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none">Get it free →</a>
    </header>

    <section className="border-b-[3px] border-black px-5 py-14 sm:px-8 sm:py-20">
      <p className="inline-block bg-black px-3 py-1 text-xs font-black uppercase tracking-widest text-[#ffe600]">A second brain. Literally.</p>
      <h1 className="mt-6 max-w-5xl text-[52px] font-black uppercase leading-[0.9] tracking-tighter sm:text-[110px]">Stop<br/>remembering.<br/><span className="bg-[#ffe600] px-2 box-decoration-clone">Start thinking.</span></h1>
      <div className="mt-10 grid max-w-5xl gap-8 md:grid-cols-[1fr_auto] md:items-end">
        <p className="max-w-xl text-xl font-medium leading-snug">Your brain is a terrible filing cabinet and a brilliant engine. Synapse is the cabinet — automatic, searchable, and it answers back.</p>
        <a href="#price" className="inline-block border-[3px] border-black bg-black px-8 py-4 text-center text-lg font-black uppercase text-white shadow-[6px_6px_0_#ffe600] hover:shadow-none">Try free. Now.</a>
      </div>
      <p className="mt-6 text-sm font-bold uppercase">No credit card. No folders. No “productivity system” guilt.</p>
    </section>

    <section className="grid border-b-[3px] border-black sm:grid-cols-3">
      {[["4,802","notes captured / week"],["0","folders you maintain"],["0.4s","average recall time"]].map(([n,l],i)=>(
        <div key={l} className={`px-6 py-10 text-center ${i<2?"border-b-[3px] border-black sm:border-b-0 sm:border-r-[3px]":""} ${i===1?"bg-[#ffe600]":""}`}>
          <p className="text-6xl font-black tracking-tighter">{n}</p><p className="mt-2 text-sm font-bold uppercase">{l}</p>
        </div>
      ))}
    </section>

    <section id="manifesto" className="px-5 py-16 sm:px-8">
      <h2 className="text-4xl font-black uppercase tracking-tight sm:text-6xl">The manifesto</h2>
      <p className="mt-6 max-w-3xl text-2xl font-bold leading-snug">Notes apps ask you to organise. Synapse organises <span className="underline decoration-[#ffe600] decoration-[6px] underline-offset-4">while you write</span>. That’s the whole product. Everything else is just not penalising you for having a human memory.</p>
    </section>

    <section id="how" className="border-y-[3px] border-black">
      {rows.map(([n,t,d])=>(
        <div key={n} className="group grid gap-2 border-b-[3px] border-black px-5 py-8 last:border-b-0 hover:bg-[#ffe600] sm:grid-cols-[120px_280px_1fr] sm:px-8 sm:py-10">
          <span className="text-4xl font-black">{n}</span><h3 className="text-3xl font-black uppercase">{t}</h3><p className="max-w-xl text-lg font-medium leading-relaxed">{d}</p>
        </div>
      ))}
    </section>

    <section className="grid md:grid-cols-2">
      <div className="border-b-[3px] border-black px-5 py-14 sm:px-8 md:border-b-0 md:border-r-[3px]">
        <p className="text-5xl font-black leading-none">“</p>
        <blockquote className="mt-2 text-3xl font-black leading-tight">It found a note I wrote drunk at 2am and it was <span className="bg-[#ffe600] px-1">exactly right.</span></blockquote>
        <p className="mt-4 font-bold uppercase text-sm">— A user, probably you soon</p>
      </div>
      <div className="bg-black px-5 py-14 text-white sm:px-8">
        <h3 className="text-3xl font-black uppercase">Bring your mess</h3>
        <ul className="mt-6 space-y-3 text-lg font-bold uppercase">
          <li>✓ Notion exports</li><li>✓ Obsidian vaults</li><li>✓ Apple Notes</li><li>✓ Random PDFs &amp; screenshots</li><li>✓ Voice memos you’ll never replay</li>
        </ul>
        <p className="mt-6 text-[#ffe600] font-black uppercase">Synapse sorts it. You don’t.</p>
      </div>
    </section>

    <section id="price" className="border-t-[3px] border-black px-5 py-16 text-center sm:px-8">
      <h2 className="text-5xl font-black uppercase leading-none sm:text-7xl">£0 to start.<br/>£6/mo when it clicks.</h2>
      <p className="mx-auto mt-5 max-w-md text-lg font-medium">1,000 free notes. Unlimited recall questions. Cancel in one click — we’re not animals.</p>
      <form className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row">
        <input required type="email" placeholder="YOUR@EMAIL.COM" className="min-w-0 flex-1 border-[3px] border-black px-5 py-4 font-bold uppercase outline-none focus:bg-[#ffe600]"/>
        <button className="border-[3px] border-black bg-black px-8 py-4 font-black uppercase text-white shadow-[5px_5px_0_#ffe600] hover:shadow-none">Start →</button>
      </form>
    </section>
    <footer className="flex flex-wrap items-center justify-between gap-2 border-t-[3px] border-black bg-[#ffe600] px-5 py-4 text-sm font-black uppercase sm:px-8">
      <span>Synapse — Iteration 3/5 Brutalist</span><Link href="/4" className="underline">Next: Aurora →</Link>
    </footer>
  </div>);
}
