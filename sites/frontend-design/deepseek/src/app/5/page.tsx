import styles from "./page.module.css";

const strip = [
  "Ideas",
  "People",
  "Projects",
  "Reading",
  "Half-thoughts",
  "Archive",
];

const rooms = [
  {
    name: "Ideas",
    count: "62 notes",
    copy: "Sparks, lines from books, things said in the shower.",
    tone: "lime",
    icon: (
      <svg viewBox="0 0 56 56" fill="none" aria-hidden="true">
        <path d="M28 8l4.8 13.2L46 26l-13.2 4.8L28 44l-4.8-13.2L10 26l13.2-4.8L28 8Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="44" cy="12" r="2" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "Projects",
    count: "8 active",
    copy: "The essay, the talk, the thing due on Friday.",
    tone: "violet",
    icon: (
      <svg viewBox="0 0 56 56" fill="none" aria-hidden="true">
        <path d="M9 15h15l4 5h19v26H9V15Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M9 26h38M18 33h20M18 39h13" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    name: "People",
    count: "41 notes",
    copy: "What they said, what they need, what to ask next.",
    tone: "coral",
    icon: (
      <svg viewBox="0 0 56 56" fill="none" aria-hidden="true">
        <circle cx="21" cy="22" r="6" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="37" cy="25" r="5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 44c1-7 5-11 11-11s10 4 11 11M32 44c1-5 3.5-8 8-8 4 0 6 3 7 8" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    name: "Reading",
    count: "129 sources",
    copy: "Quotes, margins, and the argument you almost forgot.",
    tone: "cream",
    icon: (
      <svg viewBox="0 0 56 56" fill="none" aria-hidden="true">
        <path d="M9 15c7-3 13-2 19 2v26c-6-4-12-5-19-2V15ZM47 15c-7-3-13-2-19 2v26c6-4 12-5 19-2V15Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M15 23h8M15 29h8M33 23h8M33 29h8" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    name: "Archive",
    count: "1,204 notes",
    copy: "Everything else, still findable, still yours.",
    tone: "pink",
    icon: (
      <svg viewBox="0 0 56 56" fill="none" aria-hidden="true">
        <rect x="10" y="13" width="36" height="10" stroke="currentColor" strokeWidth="1.5" />
        <path d="M13 23v22h30V23M23 30h10" stroke="currentColor" strokeWidth="1.5" />
        <path d="M13 29h30" stroke="currentColor" strokeWidth="1.5" opacity="0.45" />
      </svg>
    ),
  },
];

export default function MemoryPalace() {
  return (
    <main className={styles.page}>
      <div className={styles.grain} aria-hidden="true" />

      <header className={styles.header}>
        <a className={styles.brand} href="#top" aria-label="Trellis home">
          <svg viewBox="0 0 30 30" fill="none" aria-hidden="true">
            <path d="M4 27V14a11 11 0 0 1 22 0v13h-7V14a4 4 0 0 0-8 0v13H4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            <circle cx="15" cy="23" r="1.6" fill="currentColor" />
          </svg>
          <span>Trellis</span>
        </a>

        <nav className={styles.nav} aria-label="Main">
          <a href="#rooms">The floor plan</a>
          <a href="#doors">Doors</a>
          <a href="#start">Pricing</a>
        </nav>

        <a className={styles.headerCta} href="#start">
          Move in
        </a>
      </header>

      <section className={styles.hero} id="top">
        <div className={styles.heroCopy}>
          <p className={styles.sticker}>
            <span aria-hidden="true">✦</span> A note-taking app for the rooms in
            your head
          </p>

          <h1>
            <span>Your mind</span>
            <span>has rooms.</span>
            <span className={styles.moveIn}>Move in.</span>
          </h1>

          <p className={styles.lede}>
            Trellis is a second brain with a floor plan: a place for every
            project, person, and half-formed thought — and doors between them.
          </p>

          <div className={styles.actions}>
            <a className={styles.primary} href="#start">
              Start your palace
            </a>
            <a className={styles.secondary} href="#rooms">
              Take the tour
            </a>
          </div>

          <p className={styles.micro}>
            <span aria-hidden="true">✦</span> Free to wander. Your notes move
            with you.
          </p>
        </div>

        <div
          className={styles.palaceScene}
          role="img"
          aria-label="A stack of rooms in a Trellis palace: Ideas, Projects, and People"
        >
          <span className={styles.noteTag}>
            1,204 notes
            <br />
            at home
          </span>

          <div className={styles.palace}>
            <div className={styles.palaceInner}>
              <div className={`${styles.palaceRoom} ${styles.roomIdeas}`}>
                <span className={styles.roomChip}>Ideas</span>
                <div className={styles.ideaCards} aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className={styles.door} aria-hidden="true">
                  <i />
                </span>
              </div>

              <div className={`${styles.palaceRoom} ${styles.roomProjects}`}>
                <span className={styles.roomChip}>Projects</span>
                <div className={styles.projectScene} aria-hidden="true">
                  <span className={styles.monitor} />
                  <span className={styles.desk} />
                  <span className={styles.mug} />
                </div>
                <span className={styles.door} aria-hidden="true">
                  <i />
                </span>
              </div>

              <div className={`${styles.palaceRoom} ${styles.roomPeople}`}>
                <span className={styles.roomChip}>People</span>
                <div className={styles.peopleScene} aria-hidden="true">
                  <span>N</span>
                  <span>M</span>
                  <span className={styles.chatBubble}>“the essay!”</span>
                </div>
                <span className={styles.door} aria-hidden="true">
                  <i />
                </span>
              </div>
            </div>

            <span className={styles.roofTag} aria-hidden="true">
              mind palace · est. 2026
            </span>
          </div>

          <span className={styles.sunSticker} aria-hidden="true">
            <svg viewBox="0 0 60 60" fill="none">
              <path d="M30 6l4.6 16.4L51 27l-16.4 4.6L30 48l-4.6-16.4L9 27l16.4-4.6L30 6Z" fill="currentColor" />
            </svg>
          </span>

          <span className={styles.squiggle} aria-hidden="true">
            <svg viewBox="0 0 90 30" fill="none">
              <path d="M2 22c10-18 18-18 25 0s15 18 22 0 15-18 22 0 12 14 17 2" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </span>
        </div>
      </section>

      <div className={styles.strip} aria-hidden="true">
        <div className={styles.stripInner}>
          {strip.map((item) => (
            <span key={item}>
              {item}
              <i>✦</i>
            </span>
          ))}
        </div>
      </div>

      <section className={styles.rooms} id="rooms">
        <div className={styles.roomsHead}>
          <div>
            <p className={styles.kicker}>The floor plan</p>
            <h2>Every thought gets a room.</h2>
          </div>
          <p>
            Not a folder tree, not a database. A place you can walk around.
            Rooms hold what belongs together; doors let anything visit
            anywhere else.
          </p>
        </div>

        <div className={styles.floorplan}>
          {rooms.map((room) => (
            <article
              className={`${styles.room} ${styles[`tone${room.tone}`]}`}
              key={room.name}
            >
              <div className={styles.roomTop}>
                <h3>{room.name}</h3>
                <span>{room.count}</span>
              </div>
              <p>{room.copy}</p>
              <div className={styles.roomIcon}>{room.icon}</div>
              <span className={styles.roomDoor} aria-hidden="true" />
            </article>
          ))}
        </div>
      </section>

      <section className={styles.doors} id="doors">
        <div className={styles.doorsCopy}>
          <p className={styles.kicker}>Doors between rooms</p>
          <h2>The doors are the point.</h2>
          <p>
            A note can live in one room and still belong to three others. Type a
            link and a door appears in both walls. No copies. No duplicates. No
            wondering where you put the thought that mattered.
          </p>

          <ul className={styles.doorList}>
            <li>
              <span aria-hidden="true">✦</span>
              <div>
                <strong>Link both ways</strong>
                <p>Every mention becomes a door in both directions.</p>
              </div>
            </li>
            <li>
              <span aria-hidden="true">✦</span>
              <div>
                <strong>Move without copying</strong>
                <p>A note can visit a project without leaving its room.</p>
              </div>
            </li>
            <li>
              <span aria-hidden="true">✦</span>
              <div>
                <strong>Find the path back</strong>
                <p>Follow a thread from a half-thought to the finished thing.</p>
              </div>
            </li>
          </ul>
        </div>

        <div className={styles.doorScene} aria-label="Three connected rooms: Ideas, Projects, and People">
          <span className={styles.doorPath} aria-hidden="true" />
          <div className={`${styles.doorway} ${styles.doorIdeas}`}>
            <span className={styles.doorLabel}>Ideas</span>
            <strong>attention is a garden</strong>
            <span className={styles.doorArch} aria-hidden="true" />
          </div>
          <div className={`${styles.doorway} ${styles.doorProjects}`}>
            <span className={styles.doorLabel}>Projects</span>
            <strong>essay 04</strong>
            <span className={styles.doorArch} aria-hidden="true" />
          </div>
          <div className={`${styles.doorway} ${styles.doorPeople}`}>
            <span className={styles.doorLabel}>People</span>
            <strong>Nia, re: the draft</strong>
            <span className={styles.doorArch} aria-hidden="true" />
          </div>
          <span className={styles.doorSticker} aria-hidden="true">
            one note, three doors
          </span>
        </div>
      </section>

      <section className={styles.quote}>
        <figure className={styles.bubble}>
          <blockquote>
            &ldquo;It&rsquo;s the first app that feels like my brain has
            furniture. I know where things are, and I can walk to them.&rdquo;
          </blockquote>
          <figcaption>
            <span className={styles.avatar} aria-hidden="true">
              NO
            </span>
            <span>
              <strong>Nia Okafor</strong>
              Product designer, notes since 2024
            </span>
          </figcaption>
        </figure>
      </section>

      <section className={styles.start} id="start">
        <span className={styles.startStar} aria-hidden="true">
          ✦
        </span>
        <div className={styles.startInner}>
          <p className={styles.kickerLight}>No keys needed</p>
          <h2>There&rsquo;s a room for that.</h2>
          <p>
            Bring the thought you keep almost losing. Trellis will give it four
            walls, a window, and a door to the next one.
          </p>
          <div className={styles.startActions}>
            <a className={styles.startButton} href="#top">
              Move in free
            </a>
            <span>No credit card. No lease. Leave anytime.</span>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerBrand}>
          <span>Trellis</span>
          <p>A second brain with a floor plan.</p>
        </div>
        <div className={styles.footerCol}>
          <span>The palace</span>
          <a href="#rooms">Floor plan</a>
          <a href="#doors">Doors</a>
          <a href="#start">Pricing</a>
        </div>
        <div className={styles.footerCol}>
          <span>Elsewhere</span>
          <a href="#top">Field notes</a>
          <a href="#top">Changelog</a>
          <a href="#top">Contact</a>
        </div>
        <span className={styles.copyright}>
          © 2026 Trellis · There is always another room
        </span>
      </footer>
    </main>
  );
}
