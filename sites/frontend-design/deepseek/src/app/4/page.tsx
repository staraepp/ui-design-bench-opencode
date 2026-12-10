import styles from "./page.module.css";

const metrics = [
  { value: "0.02s", label: "median search", note: "local index" },
  { value: "100%", label: "plain text", note: "markdown" },
  { value: "∞", label: "nesting depth", note: "no hierarchy tax" },
  { value: "0", label: "streaks or badges", note: "by design" },
];

const spec = [
  {
    label: "Capture",
    key: "⌘ N",
    ref: "§ 1.01",
    copy: "Write in a blank note without deciding where it belongs. File it later, or never.",
  },
  {
    label: "Connect",
    key: "[[",
    ref: "§ 1.02",
    copy: "Type two brackets to link. Trellis writes the backlink on both notes while you keep typing.",
  },
  {
    label: "Recall",
    key: "⌘ K",
    ref: "§ 1.03",
    copy: "Search titles, bodies, tags, and the lines between notes. Results arrive in milliseconds.",
  },
  {
    label: "Resurface",
    key: "⌘ R",
    ref: "§ 1.04",
    copy: "A short morning queue of old notes that touch today’s page. Dismiss it with one key.",
  },
  {
    label: "Keep",
    key: ".md",
    ref: "§ 1.05",
    copy: "Every note is a file on your disk. Read it in any editor. Leave whenever you like.",
  },
];

const principles = [
  {
    name: "One place, not five",
    copy: "Notes, tasks, and sources share the same text. Nothing needs to be re-filed into a second system.",
  },
  {
    name: "Files, not hostages",
    copy: "Markdown on your disk, readable by anything. Export is not a feature; it is the format.",
  },
  {
    name: "Quiet by default",
    copy: "No feed, no streak, no notification unless you ask. The tool waits until you have a thought.",
  },
];

export default function Instrument() {
  return (
    <main className={styles.page}>
      <div className={styles.topbar}>
        <span>TRELLIS / DESKTOP &amp; WEB</span>
        <span className={styles.status}>● ALL NOTES LOCAL</span>
        <span>BUILD 4.2.1</span>
      </div>

      <header className={styles.header}>
        <a className={styles.brand} href="#top" aria-label="Trellis home">
          <span className={styles.logo} aria-hidden="true">
            <i />
            <i />
          </span>
          <span>TRELLIS</span>
        </a>

        <nav className={styles.nav} aria-label="Main">
          <a href="#method">Method</a>
          <a href="#spec">Specification</a>
          <a href="#principles">Principles</a>
        </nav>

        <a className={styles.headerCta} href="#start">
          Start writing
        </a>
      </header>

      <section className={styles.hero} id="top">
        <div className={styles.heroCopy}>
          <p className={styles.kicker}>{"// note-taking, engineered"}</p>

          <h1>Your memory is lossy. Your notes shouldn&rsquo;t be.</h1>

          <p className={styles.lede}>
            Trellis keeps every thought one keystroke away. Plain text,
            local-first, and fast enough to keep up with the way you actually
            think.
          </p>

          <div className={styles.actions}>
            <a className={styles.primary} href="#start">
              Start writing
            </a>
            <a className={styles.secondary} href="#spec">
              Read the spec <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div className={styles.heroMeta}>
            <span>macOS · Windows · Linux · iOS</span>
            <span>No account required</span>
          </div>
        </div>

        <div
          className={styles.desk}
          role="img"
          aria-label="The Trellis desktop app with a note open and the quick-open search overlaid"
        >
          <div className={styles.noteWindow} aria-hidden="true">
            <div className={styles.noteBar}>
              <span>NOTES / MEMORY / WHY STORIES STICK</span>
              <span>7 BACKLINKS</span>
            </div>
            <div className={styles.noteBody}>
              <div className={styles.noteMain}>
                <span className={styles.noteMeta}>
                  UPDATED 2 MIN AGO · 1,204 WORDS
                </span>
                <h3>Why stories stick</h3>
                <p>
                  Narrative compresses experience into something shareable. A
                  sequence of events becomes a shape you can carry, and carry
                  again.
                </p>
                <p>
                  <mark>
                    Memory is not a warehouse. It is a rehearsal space.
                  </mark>{" "}
                  The story is the room you keep returning to.
                </p>
                <p>
                  Link this to{" "}
                  <span className={styles.noteLink}>[[narrative as compression]]</span>{" "}
                  and <span className={styles.noteLink}>[[the feeling of being told]]</span>.
                </p>
              </div>
              <div className={styles.backlinks}>
                <span>LINKED FROM</span>
                <b>Attention</b>
                <b>Memory palaces</b>
                <b>Reading notes</b>
                <b>Essay 04</b>
                <b>+3 more</b>
              </div>
            </div>
          </div>

          <div className={styles.palette} aria-hidden="true">
            <span className={styles.paletteKey}>⌘ K</span>
            <div className={styles.searchRow}>
              <svg viewBox="0 0 16 16" fill="none">
                <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.4" />
                <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.4" />
              </svg>
              <span className={styles.query}>why stories stick</span>
              <span className={styles.caret} />
              <span className={styles.esc}>ESC</span>
            </div>

            <div className={styles.resultsLabel}>QUICK OPEN · 4 RESULTS</div>

            <div className={`${styles.result} ${styles.selected}`}>
              <span className={styles.resIndex}>1</span>
              <span>
                <strong>Why stories stick</strong>
                <small>Notes / Memory / 1,204 words</small>
              </span>
              <span className={styles.enter}>↵</span>
            </div>

            <div className={styles.result}>
              <span className={styles.resIndex}>2</span>
              <span>
                <strong>Narrative as compression</strong>
                <small>Notes / Craft / 620 words</small>
              </span>
            </div>

            <div className={styles.result}>
              <span className={styles.resIndex}>3</span>
              <span>
                <strong>The feeling of being told</strong>
                <small>Reading / 2025 / 311 words</small>
              </span>
            </div>

            <div className={styles.result}>
              <span className={styles.resIndex}>4</span>
              <span>
                <strong>Story spine, annotated</strong>
                <small>Projects / Essay / 890 words</small>
              </span>
            </div>

            <div className={styles.paletteFoot}>
              <span>
                <b>↑↓</b> navigate
              </span>
              <span>
                <b>↵</b> open
              </span>
              <span>
                <b>⌘ N</b> new note
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.metrics} aria-label="Trellis in numbers">
        <div className={styles.metricsInner}>
          {metrics.map((metric) => (
            <div className={styles.metric} key={metric.label}>
              <span className={styles.metricValue}>{metric.value}</span>
              <span className={styles.metricLabel}>{metric.label}</span>
              <span className={styles.metricNote}>{metric.note}</span>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.spec} id="spec">
        <div className={styles.specHead}>
          <div>
            <p className={styles.sectionKicker}>§ The specification</p>
            <h2>Five verbs. That is the whole app.</h2>
          </div>
          <p>
            Most note tools grow into project managers. Trellis stays a writing
            surface with a very good memory. Here is the complete manual.
          </p>
        </div>

        <div className={styles.specRows}>
          {spec.map((row) => (
            <div className={styles.specRow} key={row.label}>
              <span className={styles.specLabel}>{row.label}</span>
              <kbd className={styles.key}>{row.key}</kbd>
              <p>{row.copy}</p>
              <span className={styles.specRef}>{row.ref}</span>
            </div>
          ))}
        </div>

        <p className={styles.specFoot}>
          <span aria-hidden="true">→</span> Also available as a keyboard
          shortcut, because reaching for the mouse is a context switch.
        </p>
      </section>

      <section className={styles.manifesto} id="method">
        <div className={styles.manifestoInner}>
          <p className={styles.sectionKickerLight}>§ The principles</p>
          <h2>No dashboards. No streaks. No second inbox.</h2>
          <p className={styles.manifestoLede}>
            We built Trellis for the work, not the ritual of managing the work.
            Everything here earns its place by making a thought easier to find.
          </p>

          <div className={styles.principleGrid} id="principles">
            {principles.map((principle) => (
              <article className={styles.principle} key={principle.name}>
                <h3>{principle.name}</h3>
                <p>{principle.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.quote}>
        <div className={styles.quoteInner}>
          <blockquote>
            &ldquo;I wanted a place to put a sentence at 2am and find it again
            at 10am. Trellis is the first app that didn&rsquo;t ask me to build
            a system around that perfectly reasonable request.&rdquo;
          </blockquote>
          <div className={styles.quoteMeta}>
            <span>Sam Okafor</span>
            <span>Staff engineer, independent researcher</span>
            <span>User since 2024</span>
          </div>
        </div>
      </section>

      <section className={styles.start} id="start">
        <span className={styles.startGlyph} aria-hidden="true">
          ⌘N
        </span>
        <div className={styles.startInner}>
          <p className={styles.sectionKickerLight}>§ Start</p>
          <h2>Start with one line.</h2>
          <p>
            No workspace to configure. No onboarding tour. Open a note, type a
            sentence, and let the connections arrive on their own.
          </p>
          <div className={styles.startActions}>
            <a className={styles.startButton} href="#top">
              Open a blank note
            </a>
            <span>Free forever for local notes.</span>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerBrand}>
          <span>TRELLIS</span>
          <p>A second brain with a first-class search box.</p>
        </div>
        <div className={styles.footerCol}>
          <span>PRODUCT</span>
          <a href="#spec">Specification</a>
          <a href="#principles">Principles</a>
          <a href="#start">Download</a>
        </div>
        <div className={styles.footerCol}>
          <span>MORE</span>
          <a href="#top">Changelog</a>
          <a href="#top">Field notes</a>
          <a href="#top">Contact</a>
        </div>
        <span className={styles.copyright}>
          © 2026 TRELLIS SYSTEMS · v4.2.1
        </span>
      </footer>
    </main>
  );
}
