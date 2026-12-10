import styles from "./page.module.css";

const facts = ["Plain text", "Works offline", "Free to start"];

const methods = [
  {
    tab: "01 · Capture",
    title: "Get it down before it gets away.",
    body: "One keystroke opens a card. No folders, no naming ceremony, no inbox to clear. Write the thought down while it still has a pulse.",
    example: "a thought, as it arrived",
    kind: "capture" as const,
  },
  {
    tab: "02 · Connect",
    title: "Let the card find its neighbours.",
    body: "Type two brackets and Trellis suggests the notes that belong beside this one. Connections form a trail you can follow months later.",
    example: "[[attention]] → [[rest]]",
    kind: "connect" as const,
  },
  {
    tab: "03 · Recall",
    title: "Meet your old thinking again.",
    body: "Every morning, a few cards from the archive return — chosen because they touch what you are working on now, not because a robot thinks you forgot.",
    example: "FROM THE DRAWER, 14 MARCH",
    kind: "recall" as const,
  },
];

export default function CardCatalogue() {
  return (
    <main className={styles.page}>
      <div className={styles.grain} aria-hidden="true" />

      <header className={styles.header}>
        <a href="#top" className={styles.wordmark} aria-label="Trellis home">
          <svg
            className={styles.mark}
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
          >
            <path d="M3 3h22v22H3z" stroke="currentColor" strokeWidth="1.5" />
            <path d="M3 3l22 22M25 3L3 25" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          <span>Trellis</span>
        </a>

        <nav className={styles.nav} aria-label="Main">
          <a href="#method">The method</a>
          <a href="#notes">Field notes</a>
          <a href="#start">Pricing</a>
        </nav>

        <a className={styles.headerCta} href="#start">
          Start free
        </a>
      </header>

      <section className={styles.hero} id="top">
        <div className={styles.heroCopy}>
          <p className={styles.kicker}>
            <span>Slip-box no. 001</span>
            <span className={styles.kickerRule} aria-hidden="true" />
            <span>Est. 2026</span>
          </p>

          <h1 className={styles.headline}>
            A slip-box for the thoughts you haven&rsquo;t connected yet.
          </h1>

          <p className={styles.lede}>
            Trellis is a note-taking app for the long game. Capture the
            half-formed idea now; when a related thought arrives, the two are
            already in the same drawer.
          </p>

          <div className={styles.actions}>
            <a className={styles.primary} href="#start">
              Start your slip-box
            </a>
            <a className={styles.textLink} href="#method">
              See how connecting works
              <span aria-hidden="true"> ↓</span>
            </a>
          </div>

          <ul className={styles.facts}>
            {facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </div>

        <div className={styles.cardScene} aria-label="An example Trellis note card">
          <div className={styles.pencilNote} aria-hidden="true">
            the one worth keeping
          </div>

          <article className={styles.backCard} aria-hidden="true">
            <div className={styles.backCardTop}>
              <span>DRAWER 02</span>
              <span>PRACTICE</span>
            </div>
            <div className={styles.backCardLines} />
            <span className={styles.backTab}>ON WRITING</span>
          </article>

          <article className={styles.card}>
            <div className={styles.cardTop}>
              <span>TRELLIS / CARD 0142</span>
              <span>FILED 09.12.26</span>
            </div>

            <div className={styles.cardTab}>6 connections</div>

            <h2 className={styles.noteTitle}>
              Attention is a garden, not a spotlight.
            </h2>

            <p className={styles.noteBody}>
              The mind keeps what it returns to. A note is a return ticket. Link
              it to the thing that made you write it down, and to the thing
              you&rsquo;ll need it for later.
            </p>

            <p className={styles.noteLink}>
              <span aria-hidden="true">↳ </span>see{" "}
              <a href="#method">[[deliberate practice]]</a> and{" "}
              <a href="#method">[[rest as work]]</a>
            </p>

            <div className={styles.cardFoot}>
              <div className={styles.tags}>
                <span>#attention</span>
                <span>#habits</span>
              </div>
              <span className={styles.stamp} aria-hidden="true">
                Filed &amp; linked
              </span>
            </div>
          </article>

          <div className={styles.drawerLabel} aria-hidden="true">
            <span>DRAWER 04</span>
            <strong>Attention &amp; memory</strong>
            <span className={styles.handle} />
          </div>
        </div>
      </section>

      <section className={styles.method} id="method">
        <div className={styles.methodHead}>
          <h2>Three habits, one archive.</h2>
          <p>
            Trellis stays out of the way while you write, then quietly does the
            filing. The system is old. The speed is not.
          </p>
        </div>

        <div className={styles.methodGrid}>
          {methods.map((method) => (
            <article className={styles.methodCard} key={method.tab}>
              <span className={styles.methodTab}>{method.tab}</span>
              <h3>{method.title}</h3>
              <p>{method.body}</p>

              <div className={`${styles.diagram} ${styles[method.kind]}`} aria-hidden="true">
                {method.kind === "capture" && (
                  <>
                    <span className={styles.captureLine} />
                    <span className={styles.captureLineShort} />
                    <span className={styles.captureCaret} />
                  </>
                )}
                {method.kind === "connect" && (
                  <>
                    <span className={styles.node} />
                    <span className={styles.node} />
                    <span className={styles.nodeSmall} />
                    <svg viewBox="0 0 200 60" fill="none">
                      <path
                        d="M28 32c38-28 74-2 90 0m0 0c14 5 34 8 56-8"
                        stroke="currentColor"
                        strokeWidth="1"
                        strokeDasharray="3 4"
                      />
                    </svg>
                  </>
                )}
                {method.kind === "recall" && (
                  <>
                    <span className={styles.recallDot} />
                    <span className={styles.recallRing} />
                    <span className={styles.recallRingLarge} />
                  </>
                )}
              </div>

              <span className={styles.example}>{method.example}</span>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.quote} id="notes">
        <figure>
          <blockquote>
            &ldquo;I stopped keeping a notebook for keeping and started keeping
            one for finding. Six months in, Trellis is the only place where my
            reading and my writing actually talk to each other.&rdquo;
          </blockquote>
          <figcaption>
            <span className={styles.quoteRule} aria-hidden="true" />
            Mara Ellison, research editor
          </figcaption>
        </figure>
      </section>

      <section className={styles.start} id="start">
        <div className={styles.startCard}>
          <span className={styles.startStamp} aria-hidden="true">
            Begin here
          </span>
          <p className={styles.startKicker}>No migration required</p>
          <h2>Start with one card. The rest will find it.</h2>
          <p className={styles.startCopy}>
            Bring a single thought. Trellis will give it a place, and the next
            one will have somewhere to land.
          </p>
          <div className={styles.startActions}>
            <a className={styles.primary} href="#top">
              Open a blank card
            </a>
            <span>Free for your first 1,000 notes.</span>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerWord}>Trellis</div>
        <p>
          A quiet place to think in public. Built for writers, researchers, and
          anyone with more tabs than memory.
        </p>
        <div className={styles.footerLinks}>
          <a href="#top">Top</a>
          <a href="#method">Method</a>
          <a href="#start">Start</a>
        </div>
        <span className={styles.copyright}>© 2026 Trellis Systems</span>
      </footer>
    </main>
  );
}
