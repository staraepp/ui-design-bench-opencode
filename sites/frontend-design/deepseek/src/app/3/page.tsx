import styles from "./page.module.css";

const specimens = [
  {
    tag: "Perennial",
    name: "Daily notes",
    latin: "Folium quotidianum",
    copy: "One page per day, always in the same place. Fragments go in without ceremony; the page keeps them until they are ready to be planted somewhere else.",
    foot: "Blooms every morning",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <circle cx="32" cy="32" r="10" stroke="currentColor" strokeWidth="1" />
        <path d="M32 10v7M32 47v7M10 32h7M47 32h7M16.5 16.5l5 5M42.5 42.5l5 5M47.5 16.5l-5 5M21.5 42.5l-5 5" stroke="currentColor" strokeWidth="1" />
      </svg>
    ),
  },
  {
    tag: "Climbing",
    name: "Backlinks",
    latin: "Connexio scandens",
    copy: "Every mention becomes a root in both directions. Follow a thought back to where it started, or forward to everything it has since grown into.",
    foot: "Finds its own supports",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M17 51c0-15 8-16 15-22s9-9 9-16" stroke="currentColor" strokeWidth="1" />
        <circle cx="17" cy="51" r="2.5" stroke="currentColor" strokeWidth="1" />
        <circle cx="32" cy="29" r="2.5" stroke="currentColor" strokeWidth="1" />
        <circle cx="41" cy="13" r="2.5" stroke="currentColor" strokeWidth="1" />
        <path d="M32 29c-8-1-13-5-16-11M32 29c7-1 12-4 15-9M41 13c5 1 9 4 11 8" stroke="currentColor" strokeWidth="1" />
        <path d="M19 20c-5 1-8 4-9 8M52 24c4 3 5 6 5 10" stroke="currentColor" strokeWidth="1" />
      </svg>
    ),
  },
  {
    tag: "Native",
    name: "Resurfacing",
    latin: "Memoria recurrens",
    copy: "Notes return in their own season. Trellis offers a few old thoughts each morning, chosen for what you are writing today, not for what you owe it.",
    foot: "Returns what is ready",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <circle cx="32" cy="32" r="21" stroke="currentColor" strokeWidth="1" opacity="0.4" />
        <circle cx="32" cy="32" r="14" stroke="currentColor" strokeWidth="1" opacity="0.7" />
        <circle cx="32" cy="32" r="7" stroke="currentColor" strokeWidth="1" />
        <circle cx="32" cy="32" r="2" fill="currentColor" />
        <path d="M32 11v5M32 48v5" stroke="currentColor" strokeWidth="1" />
      </svg>
    ),
  },
];

const moments = [
  {
    when: "Tuesday, 09:14",
    act: "Sown",
    title: "A line worth keeping",
    copy: "You save a sentence from a book on attention: “A garden is a better model than a spotlight.” It lands in today’s page, unconnected and unbothered.",
  },
  {
    when: "Wednesday, 16:40",
    act: "Rooted",
    title: "A neighbour appears",
    copy: "While writing about rest, you type two brackets. Trellis offers the garden note. The two are linked now, visible from either side.",
  },
  {
    when: "Sunday, 07:02",
    act: "In bloom",
    title: "The old note returns",
    copy: "You sit down to draft an essay. Both notes rise to the top of the morning page — not because you forgot them, but because you need them now.",
  },
];

export default function Herbarium() {
  return (
    <main className={styles.page}>
      <div className={styles.grain} aria-hidden="true" />

      <header className={styles.header}>
        <a className={styles.brand} href="#top" aria-label="Trellis home">
          <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
            <path d="M14 25V7" stroke="currentColor" strokeWidth="1.4" />
            <path d="M14 17c-6 0-9-3-10-8 6-1 9 2 10 8ZM14 12c5 0 8-3 9-8-5 0-8 3-9 8Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          </svg>
          <span>Trellis</span>
        </a>

        <nav className={styles.nav} aria-label="Main">
          <a href="#specimens">The garden</a>
          <a href="#season">In practice</a>
          <a href="#notes">Field notes</a>
        </nav>

        <a className={styles.headerCta} href="#start">
          Start a garden
        </a>
      </header>

      <section className={styles.hero} id="top">
        <div className={styles.heroCopy}>
          <p className={styles.kicker}>
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M10 18V7M10 12c-4 0-6-2-7-5 4-1 6 1 7 5ZM10 9c3 0 5-2 5-5-3 0-5 2-5 5Z" stroke="currentColor" strokeWidth="1.2" />
            </svg>
            A note-taking app for things that grow
          </p>

          <h1>A second brain should grow, not fill up.</h1>

          <p className={styles.lede}>
            Trellis treats every note like a seedling: somewhere to put it,
            something to grow toward, and roots that reach the ideas beside it.
            Capture in seconds. Harvest for years.
          </p>

          <div className={styles.actions}>
            <a className={styles.primary} href="#start">
              Plant your first note
            </a>
            <a className={styles.secondary} href="#specimens">
              Take the tour
            </a>
          </div>

          <p className={styles.micro}>
            <span className={styles.microDot} aria-hidden="true" />
            Free while your garden is small. Plain text, always.
          </p>
        </div>

        <div className={styles.sheetScene}>
          <span className={styles.annotationTop} aria-hidden="true">
            the thought, pressed flat
          </span>

          <figure className={styles.sheet}>
            <figcaption className={styles.sheetHead}>
              <span>Trellis Herbarium</span>
              <span>Folio 0142</span>
            </figcaption>

            <div className={styles.plantWrap}>
              <svg
                className={styles.plant}
                viewBox="0 0 300 360"
                fill="none"
                aria-label="A pressed vine growing up a trellis"
              >
                <defs>
                  <g id="leaf">
                    <path
                      d="M0 0C-14-9-17-27 0-42 17-27 14-9 0 0Z"
                      fill="currentColor"
                    />
                    <path
                      d="M0-4V-35"
                      stroke="#F8F3E4"
                      strokeWidth="0.9"
                      opacity="0.7"
                    />
                  </g>
                </defs>

                <g className={styles.trellis} stroke="currentColor">
                  <path d="M72 330V36M150 330V18M228 330V36" />
                  <path d="M62 82h176M62 154h176M62 226h176M62 298h176" />
                </g>

                <g className={styles.roots} stroke="currentColor">
                  <path d="M148 326c-10 10-22 15-38 18M150 326c2 12 9 22 18 29M152 326c12 8 26 11 40 11" />
                </g>

                <path
                  className={styles.vine}
                  d="M150 326C150 290 120 272 130 232 141 188 194 184 182 140 172 102 120 98 132 58"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />

                <g className={styles.leaves}>
                  <g transform="translate(136 274) rotate(-56) scale(0.86)">
                    <use href="#leaf" />
                  </g>
                  <g transform="translate(166 286) rotate(54) scale(0.74)">
                    <use href="#leaf" />
                  </g>
                  <g transform="translate(140 226) rotate(-64) scale(1.02)">
                    <use href="#leaf" />
                  </g>
                  <g transform="translate(176 208) rotate(62) scale(0.9)">
                    <use href="#leaf" className={styles.ochreLeaf} />
                  </g>
                  <g transform="translate(186 158) rotate(48) scale(1.05)">
                    <use href="#leaf" />
                  </g>
                  <g transform="translate(160 138) rotate(-58) scale(0.88)">
                    <use href="#leaf" />
                  </g>
                  <g transform="translate(138 96) rotate(-48) scale(0.94)">
                    <use href="#leaf" />
                  </g>
                  <g transform="translate(144 58) rotate(8) scale(0.82)">
                    <use href="#leaf" />
                  </g>
                </g>

                <g className={styles.growth} stroke="currentColor">
                  <path d="M182 140c20-5 27-19 22-34" />
                  <path d="M130 232c-20-2-28-12-28-27" />
                  <path d="M132 58c-8-13-5-25 6-31" />
                </g>

                <g className={styles.buds}>
                  <circle cx="204" cy="106" r="2.6" />
                  <circle cx="102" cy="205" r="2.2" />
                  <circle cx="138" cy="27" r="2.4" />
                  <circle cx="150" cy="18" r="1.6" />
                </g>

                <g className={styles.ideaTag}>
                  <path d="M176 208l22 6" stroke="currentColor" strokeWidth="0.8" />
                  <g transform="translate(198 190) rotate(5)">
                    <rect width="62" height="34" fill="#FBF7EA" stroke="currentColor" strokeWidth="0.9" />
                    <text x="8" y="14">IDEA 0142</text>
                    <text x="8" y="26" className={styles.tagSub}>
                      ATTENTION
                    </text>
                  </g>
                </g>
              </svg>
            </div>

            <div className={styles.sheetLabel}>
              <div>
                <span className={styles.labelSmall}>Specimen</span>
                <em>Cognitio connexa</em>
              </div>
              <div>
                <span className={styles.labelSmall}>Collected</span>
                <span>09 December 2026 · Daily notes</span>
              </div>
            </div>

            <span className={styles.sheetStamp} aria-hidden="true">
              <span>Trellis</span>
              <small>Filed</small>
            </span>
          </figure>

          <span className={styles.annotationBottom} aria-hidden="true">
            six roots already
          </span>
        </div>
      </section>

      <section className={styles.specimens} id="specimens">
        <div className={styles.specimenHead}>
          <div>
            <p className={styles.sectionKicker}>What is growing</p>
            <h2>Three things every garden needs.</h2>
          </div>
          <p>
            No folders to tend, no tags to prune. Trellis keeps the soil loose
            and the paths open; the thinking is still yours.
          </p>
        </div>

        <div className={styles.specimenGrid}>
          {specimens.map((specimen) => (
            <article className={styles.specimen} key={specimen.name}>
              <span className={styles.specimenTag}>{specimen.tag}</span>
              <div className={styles.specimenIcon}>{specimen.icon}</div>
              <h3>{specimen.name}</h3>
              <em className={styles.latin}>{specimen.latin}</em>
              <p>{specimen.copy}</p>
              <div className={styles.specimenFoot}>
                <span aria-hidden="true">✦</span>
                {specimen.foot}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.season} id="season">
        <div className={styles.seasonHead}>
          <p className={styles.sectionKicker}>A week in the garden</p>
          <h2>What it feels like when it works.</h2>
          <p>
            The same note, met three times. This is the whole promise of a
            second brain: not more storage, more return.
          </p>
        </div>

        <div className={styles.seasonTrack}>
          {moments.map((moment) => (
            <article className={styles.moment} key={moment.when}>
              <span className={styles.momentWhen}>{moment.when}</span>
              <span className={styles.momentDot} aria-hidden="true" />
              <span className={styles.momentAct}>{moment.act}</span>
              <h3>{moment.title}</h3>
              <p>{moment.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.quote} id="notes">
        <svg className={styles.quoteSprig} viewBox="0 0 240 160" fill="none" aria-hidden="true">
          <path d="M10 150C60 140 100 110 130 60c12-20 28-36 48-42" stroke="currentColor" strokeWidth="1" />
          <path d="M96 92c-18-6-26-18-28-34 18 2 27 13 28 34ZM130 60c16 0 27-8 32-22-16 0-27 8-32 22ZM152 29c-12-6-17-15-17-27 12 2 18 11 17 27Z" stroke="currentColor" strokeWidth="1" />
        </svg>
        <figure>
          <blockquote>
            &ldquo;I have kept notebooks for twenty years. Trellis is the first
            one that feels less like a drawer and more like a garden — something
            I visit, not something I maintain.&rdquo;
          </blockquote>
          <figcaption>
            <span>Clara Nwosu</span>
            <span>Novelist and writing teacher</span>
          </figcaption>
        </figure>
      </section>

      <section className={styles.start} id="start">
        <div className={styles.startCopy}>
          <p className={styles.sectionKicker}>Start where you are</p>
          <h2>There is room in the garden.</h2>
          <p>
            Bring one thought. Trellis will give it a bed, a label, and a path
            to the next one. You can move the furniture later.
          </p>
          <div className={styles.actions}>
            <a className={styles.primary} href="#top">
              Plant a note
            </a>
            <a className={styles.secondary} href="#specimens">
              Browse the specimen shelf
            </a>
          </div>
          <p className={styles.micro}>
            <span className={styles.microDot} aria-hidden="true" />
            Free plan · No card · Your notes stay as files
          </p>
        </div>

        <div className={styles.packet} aria-hidden="true">
          <div className={styles.packetTop}>
            <span>Trellis Seed Co.</span>
            <span>No. 04</span>
          </div>
          <div className={styles.packetTitle}>Second-brain mix</div>
          <svg viewBox="0 0 140 120" fill="none" aria-hidden="true">
            <path d="M70 112V58" stroke="currentColor" strokeWidth="1.4" />
            <path d="M70 82c-18 0-28-9-32-24 18-2 29 7 32 24ZM70 68c15 0 24-8 27-20-15-1-24 7-27 20ZM70 58c-8-11-6-21 4-29 6 10 5 20-4 29Z" stroke="currentColor" strokeWidth="1.4" />
            <path d="M56 112h28" stroke="currentColor" strokeWidth="1.4" />
          </svg>
          <div className={styles.packetFoot}>
            <span>Sow one thought</span>
            <span>Grows in plain text</span>
          </div>
          <span className={styles.packetStamp}>Trellis</span>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerBrand}>
          <span>Trellis</span>
          <p>Notes that keep growing after you close them.</p>
        </div>
        <div className={styles.footerCol}>
          <span>Garden</span>
          <a href="#specimens">Specimens</a>
          <a href="#season">In practice</a>
          <a href="#start">Pricing</a>
        </div>
        <div className={styles.footerCol}>
          <span>Elsewhere</span>
          <a href="#notes">Field notes</a>
          <a href="#top">Changelog</a>
          <a href="#top">Contact</a>
        </div>
        <span className={styles.copyright}>
          © 2026 Trellis · Grown in plain text
        </span>
      </footer>
    </main>
  );
}
