import styles from "./page.module.css";

const features = [
  {
    key: "α",
    name: "Capture by starlight",
    copy: "A thought arrives at an inconvenient hour. One keystroke records it with the date and the page you were reading, so the moment keeps its context.",
  },
  {
    key: "β",
    name: "Draw the line",
    copy: "As you write, Trellis offers the notes that belong nearby. Accept a connection and both ideas grow a little brighter in the atlas.",
  },
  {
    key: "γ",
    name: "Return to the sky",
    copy: "Every morning, three notes from your archive rise to the surface — chosen because they touch the work in front of you, not because a machine thinks you forgot.",
  },
];

const instruments = [
  {
    name: "The compass",
    line: "Daily notes",
    copy: "A fixed point to write toward. Open the day, keep the fragments, and let Trellis find their place later.",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <circle cx="32" cy="32" r="21" stroke="currentColor" strokeWidth="1" />
        <circle cx="32" cy="32" r="2" fill="currentColor" />
        <path d="M32 11v5M32 48v5M11 32h5M48 32h5" stroke="currentColor" strokeWidth="1" />
        <path d="M42 22L35 35l-13 7 7-13 13-7Z" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: "The sextant",
    line: "Backlinks",
    copy: "Measure the angle between two thoughts. Every mention becomes a two-way path, visible from either side.",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M13 45a28 28 0 0 1 38 0" stroke="currentColor" strokeWidth="1" />
        <path d="M32 45L46 21M32 45L18 21" stroke="currentColor" strokeWidth="1" />
        <circle cx="32" cy="45" r="2.5" fill="currentColor" />
        <path d="M25 17h14" stroke="currentColor" strokeWidth="1" />
      </svg>
    ),
  },
  {
    name: "The almanac",
    line: "Resurfacing",
    copy: "A slow calendar of your own thinking. Notes return at the season they become useful again, not on a notification schedule.",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M12 19c7-3 14-3 20 1v29c-6-4-13-4-20-1V19Z" stroke="currentColor" strokeWidth="1" />
        <path d="M52 19c-7-3-14-3-20 1v29c6-4 13-4 20-1V19Z" stroke="currentColor" strokeWidth="1" />
        <path d="M32 20v29M18 27h8M18 33h8M38 27h8M38 33h8" stroke="currentColor" strokeWidth="1" />
      </svg>
    ),
  },
];

export default function CelestialAtlas() {
  return (
    <main className={styles.page}>
      <div className={styles.stars} aria-hidden="true" />

      <header className={styles.header}>
        <a className={styles.brand} href="#top" aria-label="Trellis home">
          <svg viewBox="0 0 30 30" fill="none" aria-hidden="true">
            <circle cx="15" cy="15" r="7" stroke="currentColor" strokeWidth="1" />
            <ellipse cx="15" cy="15" rx="14" ry="5" stroke="currentColor" strokeWidth="1" transform="rotate(-24 15 15)" />
            <circle cx="15" cy="15" r="1.6" fill="currentColor" />
          </svg>
          <span>Trellis</span>
        </a>

        <nav className={styles.nav} aria-label="Main">
          <a href="#atlas">The atlas</a>
          <a href="#instruments">Instruments</a>
          <a href="#almanac">Almanac</a>
        </nav>

        <a className={styles.headerCta} href="#start">
          Start free
        </a>
      </header>

      <section className={styles.hero} id="top">
        <div className={styles.heroCopy}>
          <p className={styles.plateKicker}>
            <span>Plate I</span>
            <span className={styles.kickerLine} aria-hidden="true" />
            <em>The personal sky</em>
          </p>

          <h1>Your notes are not a pile. They are a sky.</h1>

          <p className={styles.lede}>
            Trellis is a note-taking app that charts the connections between what
            you write. Capture a thought, and it takes its place among
            everything you already know.
          </p>

          <div className={styles.actions}>
            <a className={styles.primary} href="#start">
              Open your night sky
            </a>
            <a className={styles.secondary} href="#atlas">
              See a sample atlas
            </a>
          </div>

          <ul className={styles.trust}>
            <li>Private by default</li>
            <li>Plain-text files</li>
            <li>No feed, ever</li>
          </ul>
        </div>

        <div className={styles.plate}>
          <div className={styles.plateMeta}>
            <span>Fig. 01</span>
            <span>The personal sky</span>
          </div>

          <svg
            className={styles.constellation}
            viewBox="0 0 520 560"
            fill="none"
            aria-label="A constellation of connected notes"
          >
            <g className={styles.rings} stroke="currentColor">
              <circle cx="262" cy="276" r="216" />
              <circle cx="262" cy="276" r="154" />
              <circle cx="262" cy="276" r="92" />
              <path d="M262 16v520M6 276h512" strokeDasharray="2 7" />
            </g>

            <g className={styles.constellationLines} stroke="currentColor">
              <path d="M112 176L188 132L286 196L352 110L432 178" />
              <path d="M188 132L238 258L286 196" />
              <path d="M238 258L170 344L318 428" />
              <path d="M238 258L352 322L432 292" />
              <path d="M352 322L390 404" />
              <path d="M238 258L286 196" opacity="0.4" />
            </g>

            <g className={styles.nodes}>
              <g className={styles.node}>
                <circle cx="112" cy="176" r="3.5" fill="currentColor" />
                <text x="124" y="170">attention</text>
              </g>
              <g className={styles.node}>
                <circle cx="188" cy="132" r="2.5" fill="currentColor" />
                <text x="146" y="116">practice</text>
              </g>
              <g className={`${styles.node} ${styles.focusNode}`}>
                <circle cx="238" cy="258" r="12" stroke="currentColor" strokeWidth="1" opacity="0.35" />
                <circle cx="238" cy="258" r="6" stroke="currentColor" strokeWidth="1" opacity="0.6" />
                <circle cx="238" cy="258" r="3" fill="currentColor" />
                <text x="150" y="282">memory</text>
              </g>
              <g className={styles.node}>
                <circle cx="286" cy="196" r="2.5" fill="currentColor" />
                <text x="298" y="188">stories</text>
              </g>
              <g className={styles.node}>
                <circle cx="352" cy="110" r="2" fill="currentColor" />
                <text x="362" y="100">craft</text>
              </g>
              <g className={styles.node}>
                <circle cx="432" cy="178" r="2.5" fill="currentColor" />
                <text x="404" y="158">reading</text>
              </g>
              <g className={styles.node}>
                <circle cx="170" cy="344" r="2.5" fill="currentColor" />
                <text x="98" y="368">rest</text>
              </g>
              <g className={styles.node}>
                <circle cx="318" cy="428" r="2" fill="currentColor" />
                <text x="328" y="442">ritual</text>
              </g>
              <g className={styles.node}>
                <circle cx="352" cy="322" r="2.5" fill="currentColor" />
                <text x="364" y="332">writing</text>
              </g>
              <g className={styles.node}>
                <circle cx="432" cy="292" r="2.5" fill="currentColor" />
                <text x="444" y="292">work</text>
              </g>
              <g className={styles.node}>
                <circle cx="390" cy="404" r="2" fill="currentColor" />
                <text x="400" y="414">energy</text>
              </g>
            </g>
          </svg>

          <div className={styles.focusNote}>
            <span className={styles.focusMeta}>Note 0142 · 6 links</span>
            <strong>Attention is a garden, not a spotlight</strong>
            <p>Linked from reading, practice, and rest.</p>
          </div>

          <div className={styles.plateFoot}>
            <span>Compiled 09.12.2026</span>
            <span>1,204 notes in orbit</span>
          </div>
        </div>
      </section>

      <section className={styles.atlas} id="atlas">
        <div className={styles.atlasHead}>
          <p className={styles.sectionKicker}>The atlas</p>
          <h2>What the map remembers for you.</h2>
        </div>

        <div className={styles.atlasGrid}>
          <div className={styles.orbitWrap}>
            <svg
              className={styles.orbit}
              viewBox="0 0 440 440"
              fill="none"
              aria-label="Notes arranged in rings from today to the archive"
            >
              <g stroke="currentColor" className={styles.orbitRings}>
                <circle cx="220" cy="220" r="190" />
                <circle cx="220" cy="220" r="130" />
                <circle cx="220" cy="220" r="68" />
              </g>
              <g className={styles.orbitLinks} stroke="currentColor">
                <path d="M220 220L220 88" />
                <path d="M220 220L330 275" />
                <path d="M220 220L134 300" />
                <path d="M220 220L174 146" />
              </g>
              <circle cx="220" cy="220" r="3" fill="currentColor" />
              <circle cx="220" cy="88" r="5" fill="currentColor" />
              <circle cx="330" cy="275" r="4" fill="currentColor" />
              <circle cx="134" cy="300" r="4" fill="currentColor" />
              <circle cx="174" cy="146" r="3" fill="currentColor" />
              <text x="220" y="244">today</text>
              <text x="230" y="76">this week</text>
              <text x="340" y="280">March</text>
              <text x="30" y="304">last winter</text>
              <text x="112" y="134">first note</text>
            </svg>
          </div>

          <div className={styles.featureList}>
            {features.map((feature) => (
              <article className={styles.feature} key={feature.key}>
                <span className={styles.featureKey} aria-hidden="true">
                  {feature.key}
                </span>
                <div>
                  <h3>{feature.name}</h3>
                  <p>{feature.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.instruments} id="instruments">
        <div className={styles.instrumentsHead}>
          <p className={styles.sectionKicker}>Instruments</p>
          <h2>Three tools for looking up.</h2>
          <p className={styles.instrumentsLede}>
            No dashboards, no productivity theatre. Just the instruments you need
            to find your way back to a thought.
          </p>
        </div>

        <div className={styles.instrumentGrid}>
          {instruments.map((instrument) => (
            <article className={styles.instrument} key={instrument.name}>
              <div className={styles.icon}>{instrument.icon}</div>
              <span className={styles.instrumentLine}>{instrument.line}</span>
              <h3>{instrument.name}</h3>
              <p>{instrument.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.quote} id="almanac">
        <figure className={styles.quoteInner}>
          <span className={styles.quoteStar} aria-hidden="true">
            ✦
          </span>
          <blockquote>
            &ldquo;Trellis is the first tool that felt like it knew what I was
            trying to think. I open it to find a note and leave having found an
            argument.&rdquo;
          </blockquote>
          <figcaption>
            <span>Ines Varga</span>
            <span>Essayist, The Long Read</span>
          </figcaption>
        </figure>
      </section>

      <section className={styles.start} id="start">
        <p className={styles.sectionKicker}>Begin your atlas</p>
        <h2>The sky is already full of your ideas.</h2>
        <p className={styles.startCopy}>
          Add one note. Trellis will find its first star, then the lines that
          lead to the rest.
        </p>
        <div className={styles.actions}>
          <a className={styles.primary} href="#top">
            Start charting free
          </a>
          <a className={styles.secondary} href="#atlas">
            Explore the method
          </a>
        </div>
        <span className={styles.startNote}>No credit card. No import required.</span>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerBrand}>
          <span>Trellis</span>
          <p>An atlas of everything you notice.</p>
        </div>
        <div className={styles.footerCol}>
          <span>Product</span>
          <a href="#atlas">The atlas</a>
          <a href="#instruments">Instruments</a>
          <a href="#start">Pricing</a>
        </div>
        <div className={styles.footerCol}>
          <span>Elsewhere</span>
          <a href="#top">Field notes</a>
          <a href="#top">Changelog</a>
          <a href="#top">Contact</a>
        </div>
        <span className={styles.copyright}>
          © 2026 Trellis · 51.5072° N, 0.1276° W
        </span>
      </footer>
    </main>
  );
}
