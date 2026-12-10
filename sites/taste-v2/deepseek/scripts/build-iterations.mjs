#!/usr/bin/env node
/*
  Builds the five Thoughtkeep landing-page iterations as self-contained HTML files
  (public/iterations/1.html ... 5.html) served at /1 ... /5 by the Next.js rewrites.
  The kit stays untouched in public/assets; every page's own CSS lives in its head.
*/
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const OUT = path.join(ROOT, 'public', 'iterations');

const arrow = `<svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg>`;
const chev = `<svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const P = {
  1: {
    radius: 'soft', buttons: 'pill', nav: 'nav nav--centre', mark: 'dots',
    bg: '#ffffff',
    fonts: `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Onest:wght@400..700&family=JetBrains+Mono:wght@400..500&display=swap" rel="stylesheet">`,
    root: `:root {
  --p-bg: #ffffff; --p-surface: #f4f4f2; --p-ink: #1f2b4d; --p-muted: #646b81;
  --p-accent: #f7941d; --p-accent-ink: #1f2b4d; --p-action: #f7941d; --p-action-ink: #1f2b4d;
  --p-inv-bg: #05070a; --p-inv-surface: #111417; --p-inv-ink: #ffffff; --p-inv-muted: #939597;
  --p-inv-accent: #f7941d; --p-inv-accent-ink: #1f2b4d; --p-inv-action: #f7941d; --p-inv-action-ink: #1f2b4d;
  --font-display: "Onest", system-ui, sans-serif;
  --font-text: "Onest", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  --display-weight: 400;
  --display-tracking: -0.035em;
  --display-tracking-xl: -0.04em;
}`,
  },
  2: {
    radius: 'round', buttons: 'pill', nav: 'nav nav--centre', mark: 'arc',
    bg: '#f6f0eb',
    fonts: `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Funnel+Display:wght@400..700&family=Funnel+Sans:wght@400..600&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet">`,
    root: `:root {
  --p-bg: #f6f0eb; --p-surface: #ebe0d9; --p-ink: #2c2325; --p-muted: #6a5d5e;
  --p-accent: #9a3c4c; --p-accent-ink: #ffffff; --p-action: #9a3c4c; --p-action-ink: #ffffff;
  --p-inv-bg: #2c2325; --p-inv-surface: #382f31; --p-inv-ink: #f6f0eb; --p-inv-muted: #a39b99;
  --p-inv-accent: #f6f0eb; --p-inv-accent-ink: #2c2325; --p-inv-action: #f6f0eb; --p-inv-action-ink: #2c2325;
  --font-display: "Funnel Display", system-ui, sans-serif;
  --font-text: "Funnel Sans", system-ui, sans-serif;
  --font-mono: "DM Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  --display-weight: 400;
  --display-tracking: -0.03em;
  --display-tracking-xl: -0.04em;
  --ly-scale: 0.98;
}`,
  },
  3: {
    radius: 'soft', buttons: 'arrow', nav: 'nav', mark: 'ring',
    bg: '#f7f9f8',
    fonts: `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Mona+Sans:wdth,wght@75..125,400..600&family=Geist+Mono:wght@400..500&display=swap" rel="stylesheet">`,
    root: `:root {
  --p-bg: #f7f9f8; --p-surface: #ebf0ee; --p-ink: #06525c; --p-muted: #2f737d;
  --p-accent: #06525c; --p-accent-ink: #f7f9f8; --p-action: #06525c; --p-action-ink: #f7f9f8;
  --p-inv-bg: #06525c; --p-inv-surface: #205d66; --p-inv-ink: #f7f9f8; --p-inv-muted: #c1d0d2;
  --p-inv-accent: #f7f9f8; --p-inv-accent-ink: #06525c; --p-inv-action: #f7f9f8; --p-inv-action-ink: #06525c;
  --font-display: "Mona Sans", system-ui, sans-serif;
  --font-text: "Mona Sans", system-ui, sans-serif;
  --font-mono: "Geist Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  --display-weight: 500;
  --display-tracking: -0.03em;
  --display-tracking-xl: -0.04em;
  --display-stretch: 104%;
  --ly-scale: 0.96;
}`,
  },
  4: {
    radius: 'sharp', buttons: 'arrow', nav: 'nav nav--centre', mark: 'arc',
    bg: '#0c0a08',
    fonts: `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Epilogue:wght@400..700&family=JetBrains+Mono:wght@400..500&display=swap" rel="stylesheet">`,
    root: `:root {
  --p-bg: #0c0a08; --p-surface: #181512; --p-ink: #ffffff; --p-muted: #8f8a84;
  --p-accent: #c9a45a; --p-accent-ink: #0c0a08; --p-action: #c9a45a; --p-action-ink: #0c0a08;
  --p-inv-bg: #ffffff; --p-inv-surface: #ebebeb; --p-inv-ink: #0c0a08; --p-inv-muted: #5c5b59;
  --p-inv-accent: #0c0a08; --p-inv-accent-ink: #ffffff; --p-inv-action: #0c0a08; --p-inv-action-ink: #ffffff;
  --font-display: "Epilogue", system-ui, sans-serif;
  --font-text: "Epilogue", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  --display-weight: 400;
  --display-tracking: -0.035em;
  --display-tracking-xl: -0.045em;
  --ly-scale: 0.97;
}`,
  },
  5: {
    radius: 'soft', buttons: 'arrow', nav: 'nav', mark: 'dots',
    bg: '#eeecea',
    fonts: `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Gabarito:wght@400..700&family=Figtree:wght@400..600&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet">`,
    root: `:root {
  --p-bg: #eeecea; --p-surface: #e4e1dd; --p-ink: #333231; --p-muted: #625f5b;
  --p-accent: #5c6b54; --p-accent-ink: #ffffff; --p-action: #5c6b54; --p-action-ink: #ffffff;
  --p-inv-bg: #333231; --p-inv-surface: #3e3d3c; --p-inv-ink: #eeecea; --p-inv-muted: #adaba9;
  --p-inv-accent: #eeecea; --p-inv-accent-ink: #333231; --p-inv-action: #eeecea; --p-inv-action-ink: #333231;
  --font-display: "Gabarito", system-ui, sans-serif;
  --font-text: "Figtree", system-ui, sans-serif;
  --font-mono: "DM Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  --display-weight: 400;
  --display-tracking: -0.03em;
  --display-tracking-xl: -0.04em;
  --ly-scale: 0.98;
}`,
  },
};

const titles = {
  1: ['Note-taking app for writers', 'Every note is a Markdown file in a folder you choose. Thoughtkeep links the ideas, keeps the files, and runs on macOS, Windows and Linux.'],
  2: ['Note-taking app for researchers and writers', 'It reads the folder you already keep, adds backlinks between notes, and works without a connection. Free on macOS, Windows and Linux.'],
  3: ['Note-taking app for designers', 'Your notes stay as plain files, and every link between them is written into the file. Thoughtkeep runs on macOS, Windows and Linux.'],
  4: ['Note-taking app for people with too many tabs', 'Every note is a Markdown file on your disk. Search, link and read them on macOS, Windows and Linux.'],
  5: ['Note-taking app for writers', 'Every note is a file in a folder you choose. It links the ideas, stays readable without the app, and runs on macOS, Windows and Linux.'],
};

const versions = (n) => `
  <details class="versions">
    <summary aria-label="Design iteration ${n} of 5">${['I', 'II', 'III', 'IV', 'V'][n - 1]}</summary>
    <nav class="versions__menu" aria-label="Design iterations">
      <p>Five directions for Thoughtkeep.</p>
      ${[1, 2, 3, 4, 5].map((i) => `<a href="/${i}"${i === n ? ' aria-current="page"' : ''}><span>${['I', 'II', 'III', 'IV', 'V'][i - 1]}</span><b>${['Marginalia', 'Commonplace', 'Field notes', 'Night desk', 'Reading room'][i - 1]}</b></a>`).join('')}
    </nav>
  </details>`;

const iterationsFoot = (n) => `
  <nav class="iterations-foot" aria-label="Design iterations">
    <span>Iterations</span>
    ${[1, 2, 3, 4, 5].map((i) => `<a href="/${i}"${i === n ? ' aria-current="page"' : ''} aria-label="Iteration ${i}">${['I', 'II', 'III', 'IV', 'V'][i - 1]}</a>`).join('')}
  </nav>`;

function head(n, title, desc, extraCSS = '', uiFrags = [], momentId = null, diagram = false) {
  const p = P[n];
  const fragLinks = uiFrags.map((f) => `<link rel="stylesheet" href="/assets/ui/${f}/fragment.css">`).join('\n');
  const moment = momentId
    ? `<script>document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)</script>
<link rel="modulepreload" href="/assets/moments/moments.js"><link rel="modulepreload" href="/assets/moments/lib.js"><link rel="modulepreload" href="/assets/moments/${momentId}/moment.js">
<link rel="stylesheet" href="/assets/moments/${momentId}/moment.css">`
    : '';
  return `<!doctype html>
<html lang="en" data-type="software" data-variant="${n}" data-radius="${p.radius}" data-buttons="${p.buttons}" data-motion>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Thoughtkeep: ${title}</title>
<meta name="description" content="${desc}">
<meta property="og:type" content="website">
<meta property="og:title" content="Thoughtkeep: ${title}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="/share/${n}.svg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<meta name="theme-color" content="${p.bg}">
<meta name="site-kind" content="software">
<meta name="page-type" content="software">
${p.fonts}
<link rel="stylesheet" href="/assets/system.css">
<link rel="stylesheet" href="/assets/ui/cards.css">
<link rel="stylesheet" href="/assets/motion/motion.css">
<link rel="stylesheet" href="/assets/backgrounds/backgrounds.css">
<link rel="stylesheet" href="/assets/layout/layout.css">
<link rel="stylesheet" href="/assets/icons/icon.css">
<link rel="stylesheet" href="/assets/ui/base.css">
${fragLinks}
${diagram ? '<link rel="stylesheet" href="/assets/diagrams/diagram.css">' : ''}
<link rel="stylesheet" href="/iterations/site.css">
<script>document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)</script>
<script src="/assets/backgrounds/backgrounds.js"></script>
${moment}
<style>
${p.root}
${extraCSS}
</style>
</head>`;
}

function scripts(diagram = false) {
  return `<script type="module" src="/assets/system.js"></script>
<script type="module" src="/assets/motion/motion.js"></script>
<script type="module" src="/assets/layout/layout.js"></script>
${diagram ? '<script type="module" src="/assets/diagrams/mount.js"></script>' : ''}`;
}

function nav(n, { words, menu = null, primary = 'Get the app' }) {
  const p = P[n];
  return `<header class="nav${p.nav.includes('nav--centre') ? ' nav--centre' : ''}">
  <div class="wrap nav__bar">
    <a class="skip-link" href="#top">Skip to content</a>
    <a class="nav__logo" href="#top"><span class="mark" data-mark="${p.mark}" aria-hidden="true"></span>Thoughtkeep</a>
    <nav class="nav__links" aria-label="Main">
      ${words.map((w) => w.menu ? `
      <div class="nav__item">
        <a class="nav__link" href="${w.href}">${w.label} ${chev}</a>
        <div class="nav__menu"><div class="wrap grid">${w.menu}</div></div>
      </div>` : `<div class="nav__item"><a class="nav__link" href="${w.href}">${w.label}</a></div>`).join('')}
    </nav>
    <div class="nav__actions">
      ${versions(n)}
      <a class="btn btn--primary" href="#get">${primary}${p.buttons === 'arrow' ? arrow : ''}</a>
    </div>
    <button class="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
    </button>
  </div>
</header>`;
}

function appFrame({ id = 'how', h2, lead, link, linkHref, h }) {
  return `<section class="section" id="${id}"${h ? ` style="--h: ${h}"` : ''} aria-labelledby="${id}-h">
  <div class="wrap">
    <div class="grid">
      <div class="span-5"><h2 id="${id}-h">${h2}</h2></div>
      <div class="span-6 start-7"><p class="t-lead">${lead}</p><p><a class="link" href="${linkHref}">${link}</a></p></div>
    </div>
    <div class="ui app fill" role="img" aria-label="Thoughtkeep with a folder of notes beside one open note and its backlinks">
      <div class="app__pane app__pane--list">${notesWindow()}</div>
      <div class="app__pane app__pane--open" data-ui-loop>${notesDoc()}</div>
    </div>
  </div>
</section>`;
}

const windowRows = [
  ['P', '1', 'Projects', 'The shape of a second brain', '12 links', '2m'],
  ['R', '2', 'Reading', 'Coral reef fieldwork, Lizard Island', '8 links', '1h'],
  ['J', '3', 'Journal', 'Friday review, week 18', '4 links', '3h'],
  ['P', '1', 'Projects', 'Launch plan: sync without a server', '21 links', 'Tue'],
  ['R', '2', 'Reading', 'Bleaching events, 1998 to 2024', '6 links', 'Mon'],
  ['J', '3', 'Journal', 'A note is a file with links', '17 links', 'Sun'],
  ['P', '1', 'Projects', 'Interview notes: M. Ellison', '9 links', 'Fri'],
  ['R', '2', 'Reading', 'The commonplace book', '5 links', 'Thu'],
  ['J', '3', 'Journal', 'Loose ends, April', '3 links', 'Wed'],
  ['P', '1', 'Projects', 'Reading list, spring', '11 links', 'Tue'],
  ['R', '2', 'Reading', 'How I take notes', '14 links', 'Mon'],
];

function notesWindow() {
  return `<div class="ui ui-panel ui-win" data-ui="window" data-ui-still>
  <div class="ui-win__bar">
    <span class="ui-dots" aria-hidden="true"><i></i><i></i><i></i></span>
    <span class="ui-win__crumb"><svg class="ui-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 4.5h11v8h-11z"/><path d="m2.5 5 5.5 4 5.5-4"/></svg>All notes <i>/</i> <b>Today</b></span>
    <span class="ui-spacer"></span>
    <span class="ui-win__search"><svg class="ui-icon" viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3"/></svg><span class="ui-win__ph">Search</span><span class="ui-kbd">/</span></span>
  </div>
  <div class="ui-win__body">
    <nav class="ui-win__side" aria-hidden="true">
      <span class="ui-win__nav is-on"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M2.5 4.5h11v8h-11z"/><path d="M2.5 7.5h11"/></svg>All notes<em>214</em></span>
      <span class="ui-win__nav"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M4 2.5h5l3 3v8H4z"/><path d="M9 2.5v3h3"/></svg>Journal<em>38</em></span>
      <span class="ui-win__nav"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M3 3.5h4.5c.8 0 1.5.7 1.5 1.5v8c0-.8-.7-1.5-1.5-1.5H3z"/><path d="M13 3.5H8.5c-.8 0-1.5.7-1.5 1.5v8c0-.8.7-1.5 1.5-1.5H13z"/></svg>Reading<em>64</em></span>
      <span class="ui-win__nav"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M2.5 9h3l1 1.5h3l1-1.5h3"/><path d="M2.5 9 4 3.5h8L13.5 9v3.5h-11z"/></svg>Projects<em>21</em></span>
      <span class="ui-win__nav"><svg class="ui-icon" viewBox="0 0 16 16"><circle cx="8" cy="6" r="2.5"/><path d="M3.5 13.5c.6-2.3 2.4-3.5 4.5-3.5s3.9 1.2 4.5 3.5"/></svg>People<em>12</em></span>
      <span class="ui-win__label">Views</span>
      <span class="ui-win__nav"><span class="ui-win__hash">#</span>ideas</span>
      <span class="ui-win__nav"><span class="ui-win__hash">#</span>questions</span>
      <span class="ui-win__nav"><span class="ui-win__hash">#</span>sources</span>
    </nav>
    <div class="ui-win__main">
      <div class="ui-win__cols" aria-hidden="true"><span>Folder</span><span>Note</span><span>Links</span><span>Edited</span></div>
      <ul class="ui-win__rows">
        ${windowRows.map((r, i) => `<li class="ui-win__row${i === 0 ? ' is-sel' : ''}"><span class="ui-avatar" data-tone="${r[1]}">${r[0]}</span><span class="ui-win__who">${r[2]}</span><span class="ui-win__sub">${r[3]}</span><span class="ui-win__st">${r[4]}</span><span class="ui-win__age">${r[5]}</span></li>`).join('')}
      </ul>
    </div>
  </div>
</div>`;
}

function notesDoc() {
  return `<div class="ui ui-doc" data-ui="doc">
  <article class="ui-doc__page">
    <div class="ui-doc__label">Projects · Edited 2 minutes ago</div>
    <div class="ui-doc__title">The shape of a second brain</div>
    <div class="ui-doc__text">A second brain is not a database. It is <mark class="ui-doc__mark is-on">a folder of plain text</mark> you can read without the app that made it.</div>
    <div class="ui-doc__text">The useful part is the links. <mark class="ui-doc__mark" data-kind="Backlink" data-msg="Linked from “How I take notes” and 3 more." data-where="Journal · 12 March">Every note can point to another</mark>, and Thoughtkeep writes the link into the file, so it survives a move.</div>
    <div class="ui-doc__text">Keep the folder in Google Drive, Dropbox or a git repository. Sync is a copy, not a server.</div>
    <div class="ui-doc__text">When you open the folder in another editor, the links still point at the right files. Nothing has to be exported first.</div>
    <div class="ui-doc__text">The graph is a view of those paths. Move a note and the path is updated in both files.</div>
    <div class="ui-doc__text">A daily note is one file per day, linked to the notes you mention. The journal stays a folder, not a feed.</div>
    <div class="ui-doc__text">Ask reads the same folder on your device and shows the note and line it used.</div>
    <div class="ui-doc__text">There is no database to back up and no account to lose.</div>
  </article>
  <aside class="ui-doc__note ui-panel is-on" aria-live="polite">
    <div class="ui-doc__kind"><span class="ui-doc__dot"></span><span data-doc-kind>Backlink</span></div>
    <div class="ui-doc__msg" data-doc-msg>Linked from “How I take notes” and 3 more.</div>
    <div class="ui-doc__where" data-doc-where>Journal · 12 March</div>
  </aside>
</div>`;
}

function searchFrag() {
  return `<div class="ui ui-panel ui-search" data-ui="search" data-ui-still>
  <div class="ui-search__field">
    <svg class="ui-icon" viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3"/></svg>
    <span class="ui-search__q"><span data-search-q>coral bleaching</span><i class="ui-search__caret"></i></span>
    <kbd class="ui-search__kbd">⌘K</kbd>
  </div>
  <div class="ui-search__group">Notes</div>
  <ul class="ui-search__list" data-search-list>
    <li class="ui-search__row is-sel"><span class="ui-search__ico"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M4 2.5h5l3 3v8H4z"/><path d="M9 2.5v3h3"/></svg></span><span class="ui-search__t"><b>Coral</b> reef fieldwork, Lizard Island</span><span class="ui-search__m">Note</span></li>
    <li class="ui-search__row"><span class="ui-search__ico"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M3 3.5h4.5c.8 0 1.5.7 1.5 1.5v8c0-.8-.7-1.5-1.5-1.5H3z"/><path d="M13 3.5H8.5c-.8 0-1.5.7-1.5 1.5v8c0-.8.7-1.5 1.5-1.5H13z"/></svg></span><span class="ui-search__t"><b>Bleaching</b> events, 1998 to 2024</span><span class="ui-search__m">Reading</span></li>
    <li class="ui-search__row"><span class="ui-search__ico"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M2.5 4.5h11v8h-11z"/><path d="M2.5 7.5h11"/></svg></span><span class="ui-search__t">Reef survey, April 2024</span><span class="ui-search__m">Journal</span></li>
  </ul>
  <div class="ui-search__foot"><span><kbd>↑</kbd><kbd>↓</kbd> to move</span><span><kbd>Enter</kbd> to open</span></div>
</div>`;
}

function chatFrag() {
  return `<div class="ui ui-panel ui-chat" data-ui="chat" data-ui-still>
  <div class="ui-head"><span class="ui-agent" aria-hidden="true"></span><div class="ui-title">Ask</div><span class="ui-chat__online">On this device</span><span class="ui-spacer"></span></div>
  <div class="ui-chat__body">
    <div class="ui-chat__day">Today, 11:04</div>
    <div class="ui-msg ui-msg--me" data-chat-q><span class="ui-msg__text">When did I last write about the reef?</span></div>
    <div class="ui-msg ui-msg--bot" data-chat-a><span class="ui-agent ui-msg__av" aria-hidden="true"></span><span class="ui-msg__col">
      <span class="ui-chat__answer">In <b>April 2024</b>, after the Lizard Island survey. You linked it to the 1998 baseline and to the reading list.</span>
      <span class="ui-chat__srcs"><span class="ui-chat__src"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M4 2.5h5l3 3v8H4z"/><path d="M9 2.5v3h3"/></svg>Coral reef fieldwork</span><span class="ui-chat__src"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M4 2.5h5l3 3v8H4z"/><path d="M9 2.5v3h3"/></svg>Bleaching events</span></span>
    </span></div>
    <div class="ui-msg ui-msg--me"><span class="ui-msg__text">Open the survey note.</span></div>
  </div>
  <div class="ui-chat__input"><span class="ui-chat__ph">Ask your notes</span><span class="ui-chat__send" aria-hidden="true"><svg viewBox="0 0 16 16" width="14" height="14"><path d="M8 13V3.5M3.8 7.5 8 3.3l4.2 4.2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></span></div>
</div>`;
}

function togglesFrag() {
  return `<div class="ui ui-panel ui-toggles" data-ui="toggles" data-ui-still>
  <div class="ui-head"><div class="ui-title">Link rules</div><span class="ui-spacer"></span><div class="ui-meta" data-toggles-count>3 of 4</div></div>
  <ul class="ui-toggles__list">
    <li class="ui-toggle is-on"><span class="ui-toggle__text"><span class="ui-toggle__name">Suggest backlinks</span><span class="ui-toggle__sub">Offer the notes that mention this one.</span></span><button class="ui-switch is-on" type="button" aria-label="Suggest backlinks"></button></li>
    <li class="ui-toggle is-on"><span class="ui-toggle__text"><span class="ui-toggle__name">Write links into the file</span><span class="ui-toggle__sub">Every link is a relative path.</span></span><button class="ui-switch is-on" type="button" aria-label="Write links into the file"></button></li>
    <li class="ui-toggle is-on"><span class="ui-toggle__text"><span class="ui-toggle__name">Daily note</span><span class="ui-toggle__sub">One file per day in Journal.</span></span><button class="ui-switch is-on" type="button" aria-label="Daily note"></button></li>
    <li class="ui-toggle"><span class="ui-toggle__text"><span class="ui-toggle__name">Resurface old notes</span><span class="ui-toggle__sub">One note from the archive each morning.</span></span><button class="ui-switch" type="button" aria-label="Resurface old notes"></button></li>
  </ul>
</div>`;
}

function checklistFrag() {
  return `<div class="ui ui-panel ui-checks" data-ui="checklist" data-ui-still>
  <div class="ui-checks__head"><div class="ui-title">Friday review</div><span class="ui-spacer"></span><div class="ui-meta" data-checks-count>2 of 5</div></div>
  <div class="ui-checks__bar"><i data-checks-bar style="--k:0.4"></i></div>
  <ul class="ui-checks__list">
    <li class="ui-check is-done"><span class="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-check__label">Clear the inbox</span></li>
    <li class="ui-check is-done"><span class="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-check__label">Link this week's notes</span></li>
    <li class="ui-check"><span class="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-check__label">Read one old note</span></li>
    <li class="ui-check"><span class="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-check__label">Write the loose ends</span></li>
    <li class="ui-check"><span class="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-check__label">Close the week</span></li>
  </ul>
</div>`;
}

const fileIcons = ['notion', 'obsidian', 'evernote', 'md', 'pdf', 'docx'];
const fileNames = [['Notion export', 'Notion'], ['Obsidian vault', 'Obsidian'], ['Evernote export', 'Evernote'], ['Plain notes', 'Markdown'], ['Papers', 'PDF'], ['Documents', 'Word']];
function filesFrag() {
  return `<div class="ui ui-files" data-ui="files" data-ui-still data-reading="Reading {n} of {total}">
  <div class="ui-files__status"><span class="ui-dot"></span><span data-files-status>6 files read</span></div>
  <ul class="ui-files__grid">
    ${fileIcons.map((id, i) => `<li class="ui-file is-done"><span class="ui-file__icon"><img data-icon="${id}" src="/assets/icons/${id}.svg" alt=""></span><span class="ui-file__name">${fileNames[i][0]}</span><span class="ui-file__kind">${fileNames[i][1]}</span><span class="ui-file__bar"><i></i></span><span class="ui-file__check"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 8.2 2.3 2.3 4.7-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span></li>`).join('')}
  </ul>
</div>`;
}

function getSection({ n, layout = 'form-left', visual = '', h2 = 'Get a download link', lead = 'One email with the installer and a folder of notes to start from.' }) {
  const p = P[n];
  const form = `<form class="form" action="mailto:download@thoughtkeep.example" method="post" enctype="text/plain" data-endpoint="" data-sent="Your download link is on its way. Check your inbox." novalidate>
  <div class="field"><label for="f-email">Email</label><input id="f-email" name="email" type="email" autocomplete="email" inputmode="email" required aria-describedby="f-email-err"><p class="field__error" id="f-email-err" hidden>Write an email address with an @, like name@example.com.</p></div>
  <div class="field"><label for="f-platform">Platform</label><select id="f-platform" name="platform" required aria-describedby="f-platform-err"><option value="">Choose a platform</option><option>macOS</option><option>Windows</option><option>Linux</option></select><p class="field__error" id="f-platform-err" hidden>Choose the computer you will run it on.</p></div>
  <div class="field field--full get-optional"><label for="f-what">What do you write about?</label><input id="f-what" name="what" type="text" autocomplete="off" aria-describedby="f-what-err"><p class="field__error" id="f-what-err" hidden>Optional. One line is enough.</p></div>
  <div class="btn-row"><button class="btn btn--primary" type="submit">Get the app${p.buttons === 'arrow' ? arrow : ''}</button></div>
  <p class="form__status" role="status" data-form-status></p>
  <p class="t-small muted">We send one email, then nothing unless you ask.</p>
</form>
<ul class="plain-facts get-facts">
  <li>The app for macOS, Windows or Linux</li>
  <li>A launch note that explains the folder</li>
  <li>The folder stays yours</li>
</ul>`;
  const formCol = layout === 'form-left'
    ? `<div class="span-6"><h2 id="get-h">${h2}</h2><p class="t-lead">${lead}</p>${form}</div><div class="span-6 start-7 get-visual">${visual}</div>`
    : `<div class="span-5 get-visual">${visual}</div><div class="span-6 start-7"><h2 id="get-h">${h2}</h2><p class="t-lead">${lead}</p>${form}</div>`;
  return `<section class="section" id="get" aria-labelledby="get-h">
  <div class="wrap grid grid--top">
    ${formCol}
  </div>
</section>`;
}

function footer(n, { type = 'type', closeH2, closeLine, closeBtn = 'Get the app', variant = 'footer--statement', columns }) {
  const p = P[n];
  const btn = `<a class="btn btn--primary${type === 'type' ? ' btn--xl btn--wide' : ''}" href="#get">${closeBtn}${p.buttons === 'arrow' ? arrow : ''}</a>`;
  const close = type === 'word'
    ? `<div class="closing__cta close--word">
      <div class="section-head--split"><div><h2 id="close-h">${closeH2}</h2><p class="t-lead">${closeLine}</p></div>${btn}</div>
      <p class="close__word" aria-hidden="true">Thoughtkeep</p>
    </div>`
    : `<div class="closing__cta close--type">
      <div class="section-head"><h2 id="close-h">${closeH2}</h2><p class="t-lead">${closeLine}</p></div>
      ${btn}
    </div>`;
  return `<footer class="footer closing g2m ${variant}" id="contact" aria-labelledby="close-h">
  <div class="wrap">
    ${close}
    <div class="closing__links">
      <div class="grid">
        <div class="span-6 stack-4">
          <a class="nav__logo" href="#top"><span class="mark" data-mark="${p.mark}" aria-hidden="true"></span>Thoughtkeep</a>
          <p class="footer__lede">Note-taking for people who read and think for a living.</p>
        </div>
        ${columns}
      </div>
      <div class="footer__legal">
        <span>&copy; 2026 Thoughtkeep</span>
        <div class="socials"></div>
      </div>
    </div>
  </div>
</footer>`;
}

function footerCol(title, links) {
  return `<div class="span-2 footer__col"><h3>${title}</h3><ul>${links.map(([label, href]) => `<li><a href="${href}">${label}</a></li>`).join('')}</ul></div>`;
}

function diagramSpec() {
  return JSON.stringify({
    layout: 'hub', shape: 'radial', motion: { pulse: 'none' },
    alt: 'A Thoughtkeep folder with project, reading, journal and people notes linked around it.',
    center: { label: 'Your folder', icon: 'ui:layers' },
    spokes: [
      { label: 'Projects', icon: 'ui:folder', children: [{ label: 'Launch plan', icon: 'ui:file-text' }, { label: 'Q3 notes', icon: 'ui:file-text' }] },
      { label: 'Reading', icon: 'ui:book-open', children: [{ label: 'Coral reef', icon: 'ui:file-text' }, { label: '1998 baseline', icon: 'ui:file-text' }] },
      { label: 'Journal', icon: 'ui:pen-line', children: [{ label: 'Friday review', icon: 'ui:file-text' }, { label: 'Loose ends', icon: 'ui:file-text' }] },
      { label: 'People', icon: 'ui:users', children: [{ label: 'M. Ellison', icon: 'ui:user' }, { label: 'S. Okafor', icon: 'ui:user' }] },
    ],
  }).replace(/'/g, '&#39;');
}

function syncSpec() {
  return JSON.stringify({
    layout: 'hub', motion: { pulse: 'none' },
    alt: 'Your folder can sit in Google Drive, Dropbox or OneDrive, or in a git repository.',
    center: { label: 'Your folder', icon: 'ui:folder' },
    spokes: [
      { label: 'Google Drive', icon: 'google-drive' },
      { label: 'Dropbox', icon: 'dropbox' },
      { label: 'OneDrive', icon: 'onedrive' },
      { label: 'Git repository', icon: 'ui:git-branch' },
      { label: 'External disk', icon: 'ui:hard-drive' },
    ],
  }).replace(/'/g, '&#39;');
}

function splitSection({ id, h2, lead, facts, link, linkHref, visual, frameRole }) {
  return `<section class="section" id="${id}" aria-labelledby="${id}-h">
  <div class="wrap grid grid--top">
    <div class="span-5">
      <h2 id="${id}-h">${h2}</h2>
      <p class="t-lead">${lead}</p>
      ${facts ? `<ul class="plain-facts">${facts.map((f) => `<li>${f}</li>`).join('')}</ul>` : ''}
      ${link ? `<p><a class="link" href="${linkHref}">${link}</a></p>` : ''}
    </div>
    <div class="frame frame--split span-6 start-7"${frameRole ? ` role="img" aria-label="${frameRole}"` : ''}>
      <div class="stage">${visual}</div>
    </div>
  </div>
</section>`;
}

function writePage(n, body, { extraCSS = '', uiFrags = [], momentId = null, diagram = false }) {
  const [h1, desc] = titles[n];
  // the footer is the page's last section, never a child of <main>
  const pageBody = body.replace(/(<footer[\s\S]*?<\/footer>)\s*<\/main>/, '</main>\n$1');
  const html = `${head(n, h1, desc, extraCSS, uiFrags, momentId, diagram)}
<body>
${pageBody}
${scripts(diagram)}
</body>
</html>
`;
  fs.writeFileSync(path.join(OUT, `${n}.html`), html);
}

// ---------------------------------------------------------------- iteration 1: Marginalia
function page1() {
  const h1 = 'Note-taking app for writers';
  const extraCSS = `
/* the centred hero's dark Ask window, from the kit's centred-hero recipe */
.hero__window { background: radial-gradient(90% 70% at 70% 116%, color-mix(in oklab, var(--p-accent) 22%, var(--p-surface)) 0 38%, transparent 39%), linear-gradient(color-mix(in oklab, var(--p-accent) 10%, var(--p-bg)), color-mix(in oklab, var(--p-accent) 18%, var(--p-surface))); }
.hero__window .d-win--dark .d-win__body { grid-template-columns: 250px 1fr; min-height: 420px; }
.hero__window .d-win--dark .d-win__bar b { color: #eceef0; font-weight: 500; } .hero__window .d-win--dark .d-win__bar .sp { flex: 1; }
.d-chat { display: grid; gap: 10px; align-content: start; padding: 18px; font-size: 14px; }
.d-msg { max-width: 78%; padding: 10px 14px; border-radius: 16px; background: rgb(255 255 255 / .07); line-height: 1.45; }
.d-msg--me { justify-self: end; background: #f2f2f0; color: #121314; border-bottom-right-radius: 6px; }
.d-msg--bot { border-bottom-left-radius: 6px; }
.d-msg small { display: block; margin-top: 4px; font-size: 13px; opacity: .6; }
.d-tool { display: flex; align-items: center; gap: 8px; font-size: 13px; color: #9aa0a6; }
.d-tool::before { content: ""; width: 14px; height: 14px; border-radius: 50%; border: 2px solid currentColor; border-right-color: transparent; }
.hero__window .d-chat { padding: 14px 18px; gap: 8px; }
.hero__window .d-msg--me small { display: none; }
.hero__window .d-msg--bot { max-width: 86%; }
.hero__window .d-msg--bot small { display: inline; margin: 0 0 0 8px; white-space: nowrap; }
.inbox { border-right: 1px solid rgb(255 255 255 / .07); padding: 10px; display: grid; align-content: start; gap: 2px; }
.inbox .q { height: 34px; margin-bottom: 6px; border-radius: 9px; background: rgb(255 255 255 / .06); display: flex; align-items: center; padding: 0 10px; color: #7d8389; font-size: 13px; }
.inbox .t { display: grid; grid-template-columns: 30px 1fr auto; gap: 1px 10px; padding: 9px 8px; border-radius: 9px; font-size: 13px; }
.inbox .t.is-on { background: rgb(255 255 255 / .07); }
.inbox .t i { grid-row: 1 / span 2; width: 30px; height: 30px; border-radius: 50%; display: grid; place-items: center; font: 600 13px/1 var(--font-text); font-style: normal; color: #0c0d0f; }
.inbox .t b { font-weight: 500; color: #eceef0; } .inbox .t time { color: #7d8389; font-size: 13px; }
.inbox .t span { grid-column: 2 / -1; color: #8d9399; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.convo { display: grid; min-width: 0; align-content: start; }
.d-msg--bot { background: #22262b; color: #e9ecee; }
.acts { display: flex; gap: 8px; } .acts span { height: 30px; padding: 0 12px; border-radius: 99px; display: inline-flex; align-items: center; font-size: 13px; font-weight: 500; background: #f2f2f0; color: #0c0d0f; }
.acts span + span { background: rgb(255 255 255 / .08); color: #e9ecee; }
@media (max-width: 1023px) { .hero__window .d-win--dark .d-win__body { grid-template-columns: 1fr; } .hero__window .inbox { display: none; } }
@media (max-width: 639px) { .hero__window .d-win__bar .sp ~ span { display: none; } .d-win--dark .d-win__body { grid-template-columns: 1fr; } .inbox { display: none; } .hero__window .d-chat { font-size: 13px; padding: 12px 14px; } .hero__window .d-msg--bot small, .hero__window .d-tool { display: none; } }
/* the capture card in the feature panel (no inner box: the panel is the card) */
.capture { background: var(--bg); padding: 22px 20px 22px 0; display: grid; gap: 12px; align-content: start; height: 100%; }
.capture__bar { display: flex; align-items: center; justify-content: space-between; gap: 12px; font: 500 12px/1 var(--font-mono); color: var(--muted); }
.capture__bar kbd { font: inherit; background: var(--bg); border: 1px solid var(--line-strong); border-radius: 5px; padding: 5px 7px; }
.capture__text { margin-top: 6px; font-size: 19px; line-height: 1.45; letter-spacing: -0.015em; color: var(--ink); }
.capture__meta { display: flex; justify-content: space-between; gap: 12px; font-size: 13px; color: var(--muted); }
.capture__meta b { color: var(--action); font-weight: 500; }
.plain-facts { display: grid; gap: 0; margin: var(--s-5) 0; padding: 0; list-style: none; }
.plain-facts li { padding: 10px 0; font-size: 16px; line-height: 1.5; color: var(--ink); border-bottom: 1px solid var(--line); }
/* the Markdown file card in the compare split */
.file-card { height: 100%; min-height: 420px; padding: 26px 28px; background: var(--surface); border: 1px solid var(--line); border-radius: var(--r-lg); display: grid; align-content: start; gap: 16px; }
.file-card__bar { display: flex; justify-content: space-between; gap: 12px; font: 500 12px/1.3 var(--font-mono); color: var(--muted); }
.file-card__bar b { color: var(--ink); font-weight: 500; }
.file-card pre { margin: 0; font: 400 14px/1.65 var(--font-mono); color: var(--ink); white-space: pre-wrap; }
.file-card pre .k { color: var(--action); }
.file-card pre .m { color: var(--muted); }
`;
  const body = `${nav(1, { words: [
    { label: 'Product', href: '#how' },
    { label: 'Links', href: '#features' },
    { label: 'Ask', href: '#search' },
    { label: 'Differences', href: '#compare' },
  ] })}
<main id="top">
  <section class="hero hero--centred" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text">
      <div class="hero__c">
        <a class="pill" href="#search"><span>New</span><span class="muted">answers show the note they came from</span></a>
        <h1 id="hero-h" aria-label="${h1}"><span class="ly-mark" aria-hidden="true"></span> ${h1}</h1>
        <p class="hero__lead">Every note is a Markdown file in a folder you choose. Thoughtkeep links the ideas, keeps the files, and runs on macOS, Windows and Linux.</p>
        <div class="btn-row"><a class="btn btn--primary" href="#get">Get the app</a><a class="btn btn--secondary" href="#how">See how it works</a></div>
      </div>
      <div class="hero__window" role="img" aria-label="Thoughtkeep answering a question from three notes, with the notes listed beside the answer">
        <div class="ly-piece d-win d-win--dark" aria-hidden="true">
          <div class="d-win__bar"><span class="d-win__dots"><i></i><i></i><i></i></span><span><b>Ask</b> · 3 notes</span><span class="sp"></span><span>On this device</span></div>
          <div class="d-win__body">
            <div class="inbox">
              <div class="q">Notes</div>
              <div class="t is-on"><i style="background:#f3c98b">P</i><b>Projects</b><time>2m</time><span>The shape of a second brain</span></div>
              <div class="t"><i style="background:#9fd3b5">R</i><b>Reading</b><time>1h</time><span>Coral reef fieldwork, Lizard Island</span></div>
              <div class="t"><i style="background:#a9c4f0">J</i><b>Journal</b><time>3h</time><span>Friday review, week 18</span></div>
              <div class="t"><i style="background:#f0c9a4">P</i><b>Projects</b><time>Tue</time><span>Launch plan: sync without a server</span></div>
            </div>
            <div class="convo">
              <div class="d-chat">
                <div class="d-msg d-msg--me">When did I last write about the reef?<small>11:04</small></div>
                <div class="d-tool" data-step>Reading 3 notes and 2 PDFs</div>
                <div class="d-msg d-msg--bot" data-step>In April 2024, after the Lizard Island survey. You linked it to the 1998 baseline and to the reading list.<small>2 sources</small></div>
                <div class="acts" data-step><span>Open note</span><span>Copy link</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div></div>
  </section>

  ${appFrame({ h2: 'Every note, one window.', lead: 'The list is a folder; the page is a file. Thoughtkeep shows both, and spells out the links between them.', link: 'See the file a note really is', linkHref: '#compare' })}

  <section class="section" id="features" aria-labelledby="features-h">
    <div class="wrap">
      <div class="section-head"><h2 id="features-h">Capture and backlinks.</h2><p>Two habits, one shortcut and one pair of brackets.</p></div>
      <div class="grid">
        <article class="card card--row card--open span-6">
          <h3>Capture from any app</h3>
          <p>Press the shortcut, type a line, and return to your work. The note lands in today's file, where you can find it.</p>
          <div class="panel" style="--p-h: 300px"><div class="ui capture" role="img" aria-label="A quick capture line being saved into today's journal">
            <div class="capture__bar"><kbd>⌘ ⇧ Space</kbd><span>New note</span></div>
            <p class="capture__text">Reread the Lizard Island survey before Thursday.</p>
            <div class="capture__meta"><span>Journal · Today</span><b>Saved</b></div>
            <div class="capture__meta"><span>Markdown</span><span>1 line</span></div>
            <div class="capture__meta"><span>Linked</span><span class="muted">Lizard Island survey</span></div>
            <div class="capture__meta"><span>Today's file</span><span>3 notes</span></div>
          </div></div>
        </article>
        <article class="card card--row card--open span-6">
          <h3>Search your notes</h3>
          <p>Search reads titles, body text and links offline. Each result shows the sentence that matched, so you can tell the note before you open it.</p>
          <div class="panel" style="--p-h: 300px" data-ui-loop><div class="stage stage--fade-b"><div class="at-rise fit" style="--fit-max: 380px; --ax: max(24px, 50% - 190px); --ay: 44px">${searchFrag()}</div></div></div>
        </article>
      </div>
    </div>
  </section>

  ${splitSection({
    id: 'search',
    h2: 'Ask the question you already have.',
    lead: 'A question returns an answer with the note and line it came from. The search runs on the folder on your device.',
    facts: ['Answers name the source note', 'Works without a connection', 'No account to sign in to'],
    link: 'See the search keys',
    linkHref: '#compare',
    visual: `<div class="split-desktop at-rise to-edge fit" style="--fit-max: 400px; --ax: max(24px, 50% - 200px); --ay: 80px">${chatFrag()}</div><div class="split-phone">${searchFrag()}</div>`,
    frameRole: 'Thoughtkeep answering a question from the notes in the folder',
  })}

  <section class="section statement ground-surface" data-moment="word-highlight" aria-label="Why a folder">
    <div class="wrap">
      <p class="t-label">Why a folder</p>
      <p class="mo-wh__text">Most notes die in a folder you never open. Thoughtkeep keeps the files where you put them and puts the <strong>connections</strong> back in view. The folder is the database, the export is the folder, and the notes stay yours.</p>
      <p class="t-small muted" style="margin-top: var(--s-5)">Open the folder in any editor. Nothing to export.</p>
    </div>
  </section>

  ${splitSection({
    id: 'compare',
    h2: 'What changes when the note is a file.',
    lead: 'The format does the work that a feature usually does. There is no import step, no export step and no server holding the only copy.',
    facts: ['Links are relative paths', 'The folder opens in any editor', 'A sync service is a copy of the folder'],
    link: 'See the download options',
    linkHref: '#get',
    visual: `<div class="ui file-card" aria-hidden="true">
      <div class="file-card__bar"><b>the-shape-of-a-second-brain.md</b><span>Markdown</span></div>
      <pre><span class="m">---</span>
title: The shape of a second brain
folder: Projects
links: 12
<span class="m">---</span>

A second brain is not a database.
It is a folder of plain text you can
read without the app that made it.

The useful part is the links:
<span class="k">link: How I take notes</span>
<span class="k">link: Bleaching events, 1998 to 2024</span>

Every link is a relative path, so it
survives a move.</pre>
    </div>`,
    frameRole: 'A Markdown note with its front matter and two links',
  })}

  ${getSection({ n: 1, layout: 'form-left', visual: `<div class="panel" style="--p-h: 300px"><div class="stage"><div class="at-rise fit" style="--fit-max: 360px; --ax: max(24px, 50% - 180px); --ay: 40px">${checklistFrag()}</div></div></div>` })}

  ${footer(1, {
    type: 'type',
    closeH2: 'Your notes are already there.',
    closeLine: 'Get the app and open the folder you keep. No account, no card.',
    columns: footerCol('Product', [['How it works', '#how'], ['Linking', '#features'], ['Search', '#search']]) + footerCol('Compare', [['Differences', '#compare'], ['Download', '#get']]) + footerCol('More', [['A note is a file', '#compare'], ['Search keys', '#search'], ['All iterations', '/iterations']]),
  })}
</main>`;
  return { body, extraCSS, uiFrags: ['search', 'chat', 'checklist', 'window', 'doc'], momentId: 'word-highlight' };
}

// ---------------------------------------------------------------- iteration 2: Commonplace
function page2() {
  const h1 = 'Note-taking app for researchers and writers';
  const extraCSS = `
.hero__art { background: radial-gradient(80% 70% at 80% 10%, color-mix(in oklab, var(--p-accent) 16%, var(--p-surface)) 0 40%, transparent 41%), var(--surface); }
.hero__art .ui-win { width: 100%; border: 0; border-radius: 0; box-shadow: none; }
.hero__art .ui-win__body { min-height: 520px; }
.hero__art .ui-win__bar { background: var(--bg); }
.d-card { background: var(--bg); color: var(--ink); border: 1px solid var(--line); border-radius: var(--r-md); padding: 16px 18px; width: min(300px, calc(100% - 64px)); display: grid; gap: 10px; }
.d-card__row { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.d-card__row h5 { margin: 0; font: 500 14px/1.3 var(--font-text); }
.d-chip { font-size: 11px; font-weight: 500; padding: 5px 7px; border-radius: 5px; background: var(--surface); color: var(--muted); border: 1px solid var(--line); }
.d-note__line { display: grid; grid-template-columns: 18px 1fr; gap: 8px; font-size: 13px; line-height: 1.4; color: var(--muted); }
.d-note__line i { font-style: normal; color: var(--action); font-weight: 600; }
.d-note__line.warn i { color: var(--action); }
.hero__art .ly-piece--note { left: 32px; bottom: 32px; }
@media (max-width: 639px) { .hero__art .ly-piece--note { display: none; } .hero__art .ui-win__body { min-height: 0; } }
/* the step cards */
.step-card .panel { --p-h: 220px; }
.plain-facts { display: grid; gap: 0; margin: var(--s-5) 0; padding: 0; list-style: none; }
.plain-facts li { padding: 10px 0; font-size: 16px; line-height: 1.5; color: var(--ink); border-bottom: 1px solid var(--line); }
.diagram-panel { margin-top: var(--s-7); }
`;
  const body = `${nav(2, { words: [
    { label: 'App', href: '#how' },
    { label: 'Steps', href: '#steps' },
    { label: 'Sync', href: '#sync' },
    { label: 'Questions', href: '#questions' },
  ] })}
<main id="top">
  <section class="hero hero--collage" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text grid hero__grid">
      <div class="hero__text span-5">
        <h1 id="hero-h">${h1}</h1>
        <p class="hero__lead">It reads the folder you already keep, adds backlinks between notes, and works without a connection. Free on macOS, Windows and Linux.</p>
        <div class="btn-row"><a class="btn btn--primary" href="#get">Get the app</a><a class="btn btn--secondary" href="#how">See a note</a></div>
        <p class="hero__proof">Every note stays a Markdown file.</p>
      </div>
      <div class="hero__art span-6 start-7" role="img" aria-label="Thoughtkeep's note list with a backlink note added to the open note">
        <div class="ly-piece ly-piece--main d-win" aria-hidden="true">
          <div class="d-win__bar"><span class="d-win__dots"><i></i><i></i><i></i></span><span>Thoughtkeep · All notes</span></div>
          ${notesWindow()}
        </div>
        <div class="ly-piece ly-piece--note d-card" aria-hidden="true">
          <div class="d-card__row"><h5>Backlink added</h5><span class="d-chip" data-step data-step-at="4">Saved</span></div>
          <div class="d-note__line" data-step><i>✓</i><span><b>How I take notes</b> now links here.</span></div>
          <div class="d-note__line" data-step><i>✓</i><span><b>12 links</b> in the file.</span></div>
          <div class="d-note__line" data-step><i>✓</i><span>Written at 11:04.</span></div>
        </div>
      </div>
    </div></div>
  </section>

  ${appFrame({ id: 'how', h2: 'Every note, one window.', lead: 'A note is a file. A link is a path. The window is a view of both, with the links beside the words.', link: 'See what a first note looks like', linkHref: '#features' })}

  <section class="section" id="features" aria-labelledby="features-h">
    <div class="wrap">
      <div class="section-head"><h2 id="features-h">Ask a question. Get the note.</h2><p>Answers come with the note and line they came from, not with a confident guess.</p></div>
      <div class="grid">
        <article class="card card--row card--open span-6">
          <h3>Ask your own notes</h3>
          <p>Write a question in the command bar. Thoughtkeep answers from the folder on your device and shows the passage it used.</p>
          <div class="panel" style="--p-h: 300px" data-ui-loop><div class="stage stage--fade-b"><div class="at-rise fit" style="--fit-max: 400px; --ax: max(24px, 50% - 200px); --ay: 40px">${chatFrag()}</div></div></div>
        </article>
        <article class="card card--row card--open span-6">
          <h3>Search your notes</h3>
          <p>Search titles, body text and links offline. Filters cover folder, tag and date, and the matching sentence stays in the result.</p>
          <div class="panel" style="--p-h: 300px" data-ui-still><div class="stage stage--fade-b"><div class="at-rise to-edge" style="--fit-max: 400px; --ay: 44px">${searchFrag()}</div></div></div>
        </article>
      </div>
    </div>
  </section>

  <section class="section" id="steps" style="--h: 1; --hm: 2" aria-labelledby="steps-h">
    <div class="wrap">
      <div class="section-head"><h2 id="steps-h">Set up in three steps.</h2><p>No import needed if the notes are already Markdown.</p></div>
      <div class="grid">
        <article class="card card--row card--open span-4 step-card">
          <span class="step-num">1</span><h3>Point at your notes</h3><p>Choose a folder on your disk. Thoughtkeep reads the Markdown files already there.</p>
          <div class="panel" style="--p-h: 220px"><div class="stage stage--fade-b"><div class="at-rise fit" style="--fit-max: 340px; --ax: max(24px, 50% - 170px); --ay: 30px">${filesFrag()}</div></div></div>
        </article>
        <article class="card card--row card--open span-4 step-card">
          <span class="step-num">2</span><h3>Link the notes you have</h3><p>Type two brackets in any note. The picker searches the folder as you type.</p>
          <div class="panel" style="--p-h: 220px"><div class="stage stage--fade-b"><div class="at-rise fit" style="--fit-max: 340px; --ax: max(24px, 50% - 170px); --ay: 30px">${togglesFrag()}</div></div></div>
        </article>
        <article class="card card--row card--open span-4 step-card">
          <span class="step-num">3</span><h3>Review your notes</h3><p>Every Friday, one note gathers what you touched, what you linked and what is still open.</p>
          <div class="panel" style="--p-h: 220px"><div class="stage stage--fade-b"><div class="at-rise fit" style="--fit-max: 340px; --ax: max(24px, 50% - 170px); --ay: 30px">${checklistFrag()}</div></div></div>
        </article>
      </div>
    </div>
  </section>

  <section class="section statement ground-surface" data-moment="letters-assemble" aria-label="Nothing leaves your notes">
    <div class="wrap">
      <h2 class="mo-la__type">Nothing leaves your notes</h2>
      <p class="mo-la__sub">Every note is a file, every link is a path, and every path still works when the app is gone.</p>
    </div>
  </section>

  ${splitSection({
    id: 'sync',
    h2: 'Sync your notes with a folder.',
    lead: 'Put the folder in the drive you already use. Thoughtkeep does not keep a second copy and does not ask you to trust a new cloud.',
    facts: ['Google Drive, Dropbox or OneDrive', 'A git repository works too', 'The folder opens in any editor'],
    link: 'See the download options',
    linkHref: '#get',
    visual: `<div class="panel diagram-panel" style="--p-h: 380px"><div class="dg" data-dg-still data-diagram='${syncSpec()}'></div></div>`,
    frameRole: 'Your folder connected to Google Drive, Dropbox, OneDrive, git and an external disk',
  })}

  <section class="section" id="questions" aria-labelledby="questions-h">
    <div class="wrap grid grid--top">
      <div class="span-5">
        <h2 id="questions-h">Questions</h2>
        <p>The answers are plain, because the app is.</p>
        <p><a class="link" href="#get">Get the app</a></p>
      </div>
      <div class="span-6 start-7 faq">
        <div class="faq__item"><h3>Do I need an account?</h3><p>No. Download the app and point it at a folder. An account is only for sync.</p></div>
        <div class="faq__item"><h3>What happens if Thoughtkeep disappears?</h3><p>Your notes are Markdown files. Open the folder in any editor; the links are relative paths.</p></div>
        <div class="faq__item"><h3>Can I use the notes I already have?</h3><p>Point it at a Markdown folder, or import a Notion, Obsidian, Evernote or Word export.</p></div>
        <div class="faq__item"><h3>Does search work offline?</h3><p>Yes. The index lives in the folder and rebuilds as you type.</p></div>
        <div class="faq__item"><h3>Is there a team version?</h3><p>Thoughtkeep is a personal app. Share the folder if you want to share the notes.</p></div>
      </div>
    </div>
  </section>

  ${getSection({ n: 2, layout: 'form-left', visual: `<div class="panel" style="--p-h: 300px"><div class="stage"><div class="at-rise fit" style="--fit-max: 340px; --ax: max(24px, 50% - 170px); --ay: 40px">${checklistFrag()}</div></div></div>` })}

  ${footer(2, {
    type: 'type',
    closeH2: 'Keep the notes you already have.',
    closeLine: 'Get the app, open the folder, and the notes are there. No account, no card.',
    columns: footerCol('Product', [['How it works', '#how'], ['Steps', '#steps'], ['Sync', '#sync']]) + footerCol('Learn', [['Questions', '#questions'], ['Answers', '#features']]) + footerCol('More', [['Download', '#get'], ['Capture', '#steps'], ['All iterations', '/iterations']]),
  })}
</main>`;
  return { body, extraCSS, uiFrags: ['chat', 'search', 'toggles', 'checklist', 'files', 'window', 'doc'], momentId: 'letters-assemble', diagram: true };
}

// ---------------------------------------------------------------- iteration 3: Field notes
function page3() {
  const h1 = 'Notes for designers';
  const extraCSS = `
.hero__art { background: var(--surface); }
.hero--triptych .hero__cta .btn { height: 44px; padding-inline: var(--s-5); font-size: var(--t-body); }
/* the triptych collage pieces, no photographs */
.ly-collage .pc-card { position: absolute; background: var(--bg); border: 1px solid var(--line); border-radius: var(--r-md); padding: 16px 18px; display: grid; gap: 8px; align-content: start; min-height: 150px; color: var(--ink); font: 400 13px/1.45 var(--font-text); box-shadow: 0 18px 36px -24px rgb(0 0 0 / .28); }
.ly-collage .pc-card:not(.pc-card--code):not(.pc-card--search) { min-height: 186px; }
.pc-card__label { font: 500 10px/1.2 var(--font-mono); letter-spacing: .08em; text-transform: uppercase; color: var(--muted); }
.pc-card__title { font: 500 17px/1.25 var(--font-display); letter-spacing: -.01em; }
.pc-card__text { color: var(--muted); }
.pc-card__tags { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 2px; }
.pc-card__tags span { font-size: 10px; line-height: 1; padding: 5px 6px; border-radius: 4px; background: var(--surface); border: 1px solid var(--line); color: var(--muted); }
.pc-card__row { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; }
.pc-card__row b { font-weight: 500; }
.pc-card__row span { font-size: 11px; color: var(--muted); font-family: var(--font-mono); }
.pc-card--code { font: 400 12px/1.6 var(--font-mono); }
.pc-card--code .k { color: var(--action); }
.pc-card--search { display: grid; align-content: start; gap: 8px; }
.pc-card--search .q { height: 30px; border-radius: 6px; background: var(--surface); display: flex; align-items: center; padding: 0 9px; color: var(--muted); font-size: 12px; }
.pc-card--search .result { font-size: 12px; line-height: 1.3; color: var(--ink); padding: 7px 9px; border-radius: 5px; background: var(--surface); display: flex; justify-content: space-between; gap: 8px; }
.pc-card--search .result span { color: var(--muted); font-family: var(--font-mono); font-size: 10px; }
/* the tabs frame */
.tabs-frame .stage { min-height: 420px; }
.tabs-frame .ui { width: 100%; }
.tabs-frame .ui-win__body { min-height: 500px; }
.tabs-frame .ui-win__side { display: none; }
.tabs-frame .ui-doc { width: 100%; padding-right: 200px; }
.tabs-frame .ui-doc__page { height: 100%; }
.tabs-frame .ui-search, .tabs-frame .ui-checks, .tabs-frame .ui-toggles { width: 100%; }
.tabs-frame .tabs { margin-bottom: var(--s-6); }
.tab-panel { max-width: 46ch; margin-top: var(--s-5); }
.tab-panel p { font-size: 16px; line-height: 1.5; color: var(--ink); }
.tab-panel[hidden] { display: none; }
.diagram-wide { margin-top: var(--s-6); }
.plain-facts { display: grid; gap: 0; margin: var(--s-5) 0; padding: 0; list-style: none; }
.plain-facts li { padding: 10px 0; font-size: 16px; line-height: 1.5; color: var(--ink); border-bottom: 1px solid var(--line); }
`;
  const menu = `
    <a class="menu-card span-4" href="#tour"><div class="panel"><div class="mini-note"><span class="mini-note__label">Capture</span><span class="mini-note__title">A line, a file, done.</span><span class="mini-note__lines"><i></i><i></i><i></i></span><span class="mini-note__chips"><span class="mini-note__chip">Journal</span><span class="mini-note__chip">1 line</span></span></div></div><span class="t-card">Capture</span><span class="t-small muted">One shortcut from any app</span></a>
    <a class="menu-card span-4" href="#graph"><div class="panel"><div class="mini-note"><span class="mini-note__label">Link</span><span class="mini-note__title">Every note can point to another.</span><span class="mini-note__lines"><i></i><i></i><i></i></span><span class="mini-note__chips"><span class="mini-note__chip">Backlink</span><span class="mini-note__chip">In the file</span></span></div></div><span class="t-card">Link</span><span class="t-small muted">Backlinks written into the file</span></a>
    <a class="menu-card span-4" href="#graph"><div class="panel"><div class="mini-note"><span class="mini-note__label">Graph</span><span class="mini-note__title">See the shape of a project.</span><span class="mini-note__lines"><i></i><i></i><i></i></span><span class="mini-note__chips"><span class="mini-note__chip">View</span><span class="mini-note__chip">Not a database</span></span></div></div><span class="t-card">Graph</span><span class="t-small muted">A view of the links in your files</span></a>`;
  const body = `${nav(3, { words: [
    { label: 'App', href: '#how', menu },
    { label: 'Tour', href: '#tour' },
    { label: 'Graph', href: '#graph' },
    { label: 'Sync', href: '#sync' },
  ] })}
<main id="top">
  <section class="hero hero--triptych" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text grid hero__grid">
      <div class="span-3">
        <h1 id="hero-h">${h1}</h1>
        <p class="hero__lead">Your notes stay as plain files, and every link between them is written into the file. Thoughtkeep runs on macOS, Windows and Linux.</p>
      </div>
      <div class="ly-collage span-6 start-4" role="img" aria-label="Three sets of Thoughtkeep notes, links and a review, changing in place">
        <div class="ly-collage__set is-on">
          <div class="ly-piece pc-card" style="left: 4%; top: 5%; width: 48%"><span class="pc-card__label">Projects</span><span class="pc-card__title">The shape of a second brain</span><span class="pc-card__text">A second brain is not a database. It is a folder of plain text you can read without the app.</span><span class="pc-card__tags"><span>12 links</span><span>Projects</span></span></div>
          <div class="ly-piece pc-card" style="left: 56%; top: 26%; width: 40%"><span class="pc-card__label">Backlink</span><span class="pc-card__title">How I take notes</span><span class="pc-card__text">Linked from three notes.</span><span class="pc-card__row"><b>Journal</b><span>12 Mar</span></span></div>
          <div class="ly-piece pc-card pc-card--search" style="left: 6%; top: 36%; width: 44%"><span class="pc-card__label">Search</span><span class="q">second brain</span><span class="result"><b>The shape of a second brain</b><span>Note</span></span><span class="result"><b>How I take notes</b><span>Note</span></span></div>
          <div class="ly-piece pc-card pc-card--code" style="left: 9%; top: 58%; width: 48%"><span class="pc-card__label">On disk</span>note: the shape of a second brain<br>folder: Projects<br><span class="k">link: How I take notes</span><br><span class="k">link: 1998 baseline</span></div>
          <div class="ly-piece pc-card" style="left: 57%; top: 64%; width: 37%"><span class="pc-card__label">Tag</span><span class="pc-card__title">#questions</span><span class="pc-card__text">Loose ends, until answered.</span></div>
        </div>
        <div class="ly-collage__set" aria-hidden="true">
          <div class="ly-piece pc-card" style="left: 5%; top: 8%; width: 52%"><span class="pc-card__label">Reading</span><span class="pc-card__title">Coral reef fieldwork</span><span class="pc-card__text">The reef bleached in April, two weeks after the survey. The note links to the 1998 baseline.</span><span class="pc-card__tags"><span>Lizard Island</span><span>8 links</span></span></div>
          <div class="ly-piece pc-card" style="left: 54%; top: 47%; width: 42%"><span class="pc-card__label">Linked note</span><span class="pc-card__title">1998 baseline</span><span class="pc-card__text">Six notes point here.</span><span class="pc-card__row"><b>Reading</b><span>1998</span></span></div>
          <div class="ly-piece pc-card" style="left: 6%; top: 38%; width: 38%"><span class="pc-card__label">Tag</span><span class="pc-card__title">#reading</span><span class="pc-card__text">Six notes from this spring.</span></div>
          <div class="ly-piece pc-card pc-card--search" style="left: 8%; top: 67%; width: 50%"><span class="pc-card__label">Search</span><span class="q">reef bleaching</span><span class="result"><b>Coral reef fieldwork</b><span>Note</span></span></div>
          <div class="ly-piece pc-card" style="left: 58%; top: 67%; width: 36%"><span class="pc-card__label">Source</span><span class="pc-card__title">10.1126/science.1058</span><span class="pc-card__text">A PDF in the same folder.</span></div>
        </div>
        <div class="ly-collage__set" aria-hidden="true">
          <div class="ly-piece pc-card pc-card--code" style="left: 4%; top: 8%; width: 55%"><span class="pc-card__label">Journal · Friday</span># Friday review<br><br>Cleared the inbox.<br>Linked this week's notes.<br>- the reef survey<br>- the reading list<br><span class="k">3 loose ends</span></div>
          <div class="ly-piece pc-card" style="left: 58%; top: 33%; width: 38%"><span class="pc-card__label">This week</span><span class="pc-card__title">6 notes, 14 links.</span><span class="pc-card__text">Three open questions.</span><span class="pc-card__row"><b>Review</b><span>18 Apr</span></span></div>
          <div class="ly-piece pc-card" style="left: 8%; top: 38%; width: 40%"><span class="pc-card__label">Question</span><span class="pc-card__title">What did the 1998 survey measure?</span><span class="pc-card__text">Open, with two links.</span></div>
          <div class="ly-piece pc-card" style="left: 10%; top: 64%; width: 40%"><span class="pc-card__label">Tag</span><span class="pc-card__title">#questions</span><span class="pc-card__text">The loose ends live here until they are answered.</span></div>
          <div class="ly-piece pc-card" style="left: 56%; top: 64%; width: 38%"><span class="pc-card__label">Backlink</span><span class="pc-card__title">3 notes</span><span class="pc-card__text">Point to this review.</span><span class="pc-card__row"><b>Journal</b><span>18 Apr</span></span></div>
        </div>
      </div>
      <div class="span-3 start-10 hero__cta"><a class="btn btn--primary" href="#get">Get the app${arrow}</a></div>
    </div></div>
  </section>

  ${appFrame({ id: 'how', h2: 'Every note, one window.', lead: 'The list is a folder; the page is a file. The window shows both, with the links beside the words.', link: 'See the three jobs', linkHref: '#tour' })}

  <section class="section" id="tour" aria-labelledby="tour-h">
    <div class="wrap grid grid--top">
      <div class="span-5">
        <div class="section-head"><h2 id="tour-h">Four jobs, one note.</h2><p>Capture, write, link and review. The panel stays still while the job changes.</p></div>
        <div class="tabs" role="tablist" aria-label="What Thoughtkeep does">
          <button class="tab" role="tab" aria-selected="true" aria-controls="tab-1 screen-1" id="tabbtn-1">Capture a note</button>
          <button class="tab" role="tab" aria-selected="false" aria-controls="tab-2 screen-2" id="tabbtn-2">Write a note</button>
          <button class="tab" role="tab" aria-selected="false" aria-controls="tab-3 screen-3" id="tabbtn-3">Link two notes</button>
          <button class="tab" role="tab" aria-selected="false" aria-controls="tab-4 screen-4" id="tabbtn-4">Review the week</button>
        </div>
        <div class="tab-panel" id="tab-1" role="tabpanel" aria-labelledby="tabbtn-1"><p>Keep one note for the thought you almost lost. It lands in today's journal with the time it arrived.</p><a class="link" href="#how">See the app window</a></div>
        <div class="tab-panel" id="tab-2" role="tabpanel" aria-labelledby="tabbtn-2" hidden><p>Write in Markdown with the links folded in. The page and the file are the same note, not two copies.</p><a class="link" href="#graph">See the links</a></div>
        <div class="tab-panel" id="tab-3" role="tabpanel" aria-labelledby="tabbtn-3" hidden><p>Two brackets open the picker. The link is written into both files, so a backlink is a fact, not a suggestion.</p><a class="link" href="#graph">See the graph</a></div>
        <div class="tab-panel" id="tab-4" role="tabpanel" aria-labelledby="tabbtn-4" hidden><p>Friday gathers the notes you touched, the links you made and the loose ends. Five minutes, then the week is closed.</p><a class="link" href="#get">Get the app</a></div>
      </div>
      <div class="frame frame--split span-6 start-7">
        <div class="stage stage--fade-br tabs-frame">
          <div id="screen-1" role="tabpanel" aria-labelledby="tabbtn-1" style="position:absolute;inset:32px 32px auto 32px"><div class="ui capture" role="img" aria-label="A quick capture line being saved into today's journal"><div class="capture__bar"><kbd>⌘ ⇧ Space</kbd><span>New note</span></div><p class="capture__text">Reread the Lizard Island survey before Thursday.</p><div class="capture__meta"><span>Journal · Today</span><b>Saved</b></div><div class="capture__meta"><span>Markdown</span><span>1 line</span></div><div class="capture__meta"><span>Linked</span><span class="muted">Lizard Island survey</span></div></div></div>
          <div id="screen-2" role="tabpanel" aria-labelledby="tabbtn-2" hidden style="position:absolute;inset:32px 32px auto 32px">${notesDoc()}</div>
          <div id="screen-3" role="tabpanel" aria-labelledby="tabbtn-3" hidden style="position:absolute;inset:32px 32px auto 32px">${searchFrag()}</div>
          <div id="screen-4" role="tabpanel" aria-labelledby="tabbtn-4" hidden style="position:absolute;inset:32px 32px auto 32px">${togglesFrag()}</div>
        </div>
      </div>
    </div>
  </section>

  <section class="section ground-inverse" id="graph" data-moment="iris-opens" data-moment-opts='{"from": "base"}' aria-labelledby="graph-h">
    <div class="wrap">
      <div class="grid">
        <div class="span-5"><h2 id="graph-h">The graph is a view of your notes.</h2></div>
        <div class="span-6 start-7"><p class="t-lead">Move a note and the links move with it. Close the view and the files are still there, with the paths written into them.</p></div>
      </div>
      <div class="panel diagram-panel diagram-wide" style="--p-h: 380px"><div class="dg" data-dg-still data-diagram='${diagramSpec()}'></div></div>
    </div>
  </section>

  ${splitSection({
    id: 'sync',
    h2: 'Sync your notes with a folder.',
    lead: 'Put the folder in Google Drive, Dropbox or OneDrive, or keep it in git. Thoughtkeep does not run a server and does not keep a second copy.',
    facts: ['Google Drive, Dropbox or OneDrive', 'A git repository works too', 'The folder opens in any editor'],
    link: 'See the download options',
    linkHref: '#get',
    visual: `<div class="panel diagram-panel" style="--p-h: 380px"><div class="dg" data-dg-still data-diagram='${syncSpec()}'></div></div>`,
    frameRole: 'Your folder connected to Google Drive, Dropbox, OneDrive, git and an external disk',
  })}

  ${getSection({ n: 3, layout: 'form-left', visual: `<div class="panel" style="--p-h: 300px"><div class="stage"><div class="at-rise fit" style="--fit-max: 380px; --ax: max(24px, 50% - 190px); --ay: 40px">${filesFrag()}</div></div></div>` })}

  ${footer(3, {
    type: 'type',
    closeH2: 'Your notes are the app.',
    closeLine: 'Get the app, open the folder, and the notes are there. No account, no card.',
    variant: 'footer-columns',
    columns: footerCol('Product', [['How it works', '#how'], ['Tour', '#tour'], ['Graph', '#graph']]) + footerCol('Learn', [['Sync', '#sync'], ['Download', '#get']]) + footerCol('More', [['A note is a file', '#graph'], ['Formats', '#sync'], ['All iterations', '/iterations']]),
  })}
</main>`;
  return { body, extraCSS, uiFrags: ['checklist', 'search', 'toggles', 'files', 'doc', 'window'], momentId: 'iris-opens', diagram: true };
}

// ---------------------------------------------------------------- iteration 4: Night desk
function page4() {
  const h1 = 'Note-taking app for people with too many tabs';
  const extraCSS = `
.hero__media { background: var(--surface); }
.hero-window { position: absolute; inset: 40px 0 0 40px; width: calc(100% - 40px + 28px); }
.hero-window .ui-win { width: 100%; border: 0; border-radius: 0; box-shadow: none; background: var(--bg); }
.hero-window .ui-win__body { min-height: 100%; }
.hero__media .ly-float { background: var(--bg); color: var(--ink); }
@media (max-width: 1023px) { .hero-window { inset: 20px 0 0 20px; width: calc(100% - 20px + 24px); } }
@media (max-width: 639px) { .hero-window { inset: 12px 0 0 12px; width: calc(100% - 12px + 18px); } }
.hero__media .ui-win__side { display: none; }
/* dark cards: the lit ground in the palette's own surface, so the page reads as one night desk */
#files .card > .panel { --ground-bg: #8a6a38; --ground-surface: #a8844a; --ground-accent: var(--accent); }
#files .card > .panel .ui.capture { background: var(--bg); }
#files .capture__bar, #files .capture__meta, #files .capture__meta b { color: var(--ink); }
#files .card > .panel .capture { color: var(--ink); }
/* the marquee row inside the features section */
.formats-row { margin-top: var(--s-7); }
.formats-row .t-label { margin-bottom: var(--s-3); color: var(--muted); }
.formats-row ul { display: flex; flex-wrap: wrap; gap: 10px 28px; margin: 0; padding: 0; list-style: none; }
.formats-row li { font: 400 24px/1 var(--font-display); letter-spacing: -.02em; color: var(--muted); }
/* the code file card */
.file-card { height: 100%; min-height: 420px; padding: 26px 28px; background: var(--surface); border: 1px solid var(--line); border-radius: var(--r-lg); display: grid; align-content: start; gap: 16px; }
.file-card__bar { display: flex; justify-content: space-between; gap: 12px; font: 500 12px/1.3 var(--font-mono); color: var(--muted); }
.file-card__bar b { color: var(--ink); font-weight: 500; }
.file-card pre { margin: 0; font: 400 14px/1.65 var(--font-mono); color: var(--ink); white-space: pre-wrap; }
.file-card pre .k { color: var(--action); }
.file-card pre .m { color: var(--muted); }
.plain-facts { display: grid; gap: 0; margin: var(--s-5) 0; padding: 0; list-style: none; }
.plain-facts li { padding: 10px 0; font-size: 16px; line-height: 1.5; color: var(--ink); border-bottom: 1px solid var(--line); }
`;
  const body = `${nav(4, { words: [
    { label: 'App', href: '#how' },
    { label: 'Files', href: '#files' },
    { label: 'Graph', href: '#graph' },
    { label: 'Note', href: '#note' },
  ] })}
<main id="top">
  <section class="hero hero--split" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text grid hero__grid">
      <div class="hero__text span-5">
        <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>Markdown on your disk</p>
        <h1 id="hero-h">${h1}</h1>
        <p class="hero__lead">For researchers, writers and designers who keep twenty tabs open. Every note is a plain file, and Thoughtkeep links the ones that belong together. macOS, Windows and Linux.</p>
        <div class="btn-row"><a class="btn btn--primary" href="#get">Get the app${arrow}</a><a class="btn btn--secondary" href="#how">See how it works</a></div>
      </div>
      <div class="hero__media span-6 start-7" role="img" aria-label="Thoughtkeep's note list beside a note, with a capture card">
        <div class="hero-window" aria-hidden="true">${notesWindow()}</div>
        <div class="ly-float">
          <div class="ly-float__row"><span class="ly-live">Captured</span><span>11:04</span></div>
          <div class="ly-float__title">Three tabs into today's note</div>
        </div>
      </div>
    </div></div>
  </section>

  ${appFrame({ id: 'how', h2: 'Every note, one window.', lead: 'A note is a file. A link is a path. The window is a view of both, and the files are the source of truth.', link: 'See the file format', linkHref: '#note' })}

  <section class="section" id="files" aria-labelledby="files-h">
    <div class="wrap">
      <div class="section-head"><h2 id="files-h">Capture notes without a tab.</h2><p>The shortcut works from any app. The note lands in a folder you already understand.</p></div>
      <div class="grid">
        <article class="card card--row card--open span-6">
          <h3>One shortcut for notes</h3>
          <p>Press the shortcut, type the thought, and the note is saved in today's file. No inbox to clear later.</p>
          <div class="panel panel--flush" style="--p-h: 260px"><div class="stage stage--fade-b"><div class="ui capture" role="img" aria-label="A quick capture line being saved into today's journal">
            <div class="capture__bar"><kbd>⌘ ⇧ Space</kbd><span>New note</span></div>
            <p class="capture__text">Reread the Lizard Island survey before Thursday.</p>
            <div class="capture__meta"><span>Journal · Today</span><b>Saved</b></div>
            <div class="capture__meta"><span>Markdown</span><span>1 line</span></div>
            <div class="capture__meta"><span>Linked</span><span class="muted">Lizard Island survey</span></div>
          </div></div></div>
        </article>
        <article class="card card--row card--open span-6">
          <h3>Ask your notes for the source</h3>
          <p>Questions run on the folder on your device. The answer names the note and the line it used.</p>
          <div class="panel panel--flush" style="--p-h: 260px" data-ui-loop><div class="stage stage--fade-b"><div class="at-rise fit" style="--fit-max: 400px; --ax: max(24px, 50% - 200px); --ay: 32px">${chatFrag()}</div></div></div>
        </article>
      </div>
      <div class="formats-row">
        <p class="t-label">Files you can open later</p>
        <ul><li>Markdown</li><li>PDF</li><li>HTML</li><li>DOCX</li><li>EPUB</li><li>plain text</li><li>images</li><li>audio</li></ul>
      </div>
    </div>
  </section>

  <section class="section statement" data-moment="letters-assemble" aria-label="Notes, not tabs">
    <div class="wrap">
      <h2 class="mo-la__type">Notes, not tabs</h2>
      <p class="mo-la__sub">Every note is a Markdown file on your disk; every link is a path you can follow.</p>
    </div>
  </section>

  ${splitSection({
    id: 'graph',
    h2: 'See the shape of your notes.',
    lead: 'The graph draws the links that are already in the files. It is a view, not a database, so closing it changes nothing.',
    facts: ['A view of the folder', 'Links are relative paths', 'No separate index'],
    link: 'See a note in the graph',
    linkHref: '#note',
    visual: `<div class="panel diagram-panel" style="--p-h: 380px"><div class="dg" data-dg-still data-diagram='${diagramSpec()}'></div></div>`,
    frameRole: 'A Thoughtkeep folder with project, reading, journal and people notes linked around it',
  })}

  ${splitSection({
    id: 'note',
    h2: 'A note is a file with links.',
    lead: 'Open it in Thoughtkeep or in any text editor. The front matter holds the title and folder; the body holds the words and the relative links.',
    facts: ['Markdown with front matter', 'Links survive a move', 'The folder is the backup'],
    link: 'Get the app',
    linkHref: '#get',
    visual: `<div class="ui file-card" aria-hidden="true">
      <div class="file-card__bar"><b>coral-reef-fieldwork.md</b><span>Markdown</span></div>
      <pre><span class="m">---</span>
title: Coral reef fieldwork
folder: Reading
links: 8
<span class="m">---</span>

The reef bleached in April, two
weeks after the survey.

<span class="k">link: Bleaching events, 1998 to 2024</span>
<span class="k">link: Interview notes: M. Ellison</span>
</pre>
    </div>`,
    frameRole: 'A Markdown note with its front matter and two relative links',
  })}

  ${getSection({ n: 4, layout: 'form-left', visual: `<div class="panel" style="--p-h: 300px"><div class="stage"><div class="at-rise fit" style="--fit-max: 380px; --ax: max(24px, 50% - 190px); --ay: 40px">${filesFrag()}</div></div></div>` })}

  ${footer(4, {
    type: 'type',
    closeH2: 'A note file you can open.',
    closeLine: 'Get the app and point it at a folder. The notes stay yours. No account, no card.',
    variant: 'footer--dark',
    columns: footerCol('Product', [['How it works', '#how'], ['Files', '#files'], ['Graph', '#graph']]) + footerCol('Learn', [['A note is a file', '#note'], ['Download', '#get']]) + footerCol('More', [['Formats', '#files'], ['Search', '#files'], ['All iterations', '/iterations']]),
  })}
</main>`;
  return { body, extraCSS, uiFrags: ['window', 'doc', 'chat', 'files'], momentId: 'letters-assemble', diagram: true };
}

// ---------------------------------------------------------------- iteration 5: Reading room
function page5() {
  const h1 = 'Note-taking app for writers';
  const extraCSS = `
.hero.hero--statement.bg-halo { background-color: var(--bg); }
.hero.hero--statement .hero__lead { max-width: 46ch; }
.hero.hero--statement .hero__facts { margin-bottom: 0; }
@media (max-width: 639px) { .hero.hero--statement .hero__facts { display: grid; } }
.note-frame { min-height: 420px; }
.plain-facts { display: grid; gap: 0; margin: var(--s-5) 0; padding: 0; list-style: none; }
.plain-facts li { padding: 10px 0; font-size: 16px; line-height: 1.5; color: var(--ink); border-bottom: 1px solid var(--line); }
`;
  const menu = `
    <a class="menu-card span-4" href="#features"><div class="panel"><div class="mini-note"><span class="mini-note__label">Capture</span><span class="mini-note__title">A line, a file, done.</span><span class="mini-note__lines"><i></i><i></i><i></i></span><span class="mini-note__chips"><span class="mini-note__chip">Journal</span><span class="mini-note__chip">Markdown</span></span></div></div><span class="t-card">Capture</span><span class="t-small muted">One shortcut from any app</span></a>
    <a class="menu-card span-4" href="#note"><div class="panel"><div class="mini-note"><span class="mini-note__label">Link</span><span class="mini-note__title">Every note can point to another.</span><span class="mini-note__lines"><i></i><i></i><i></i></span><span class="mini-note__chips"><span class="mini-note__chip">Backlink</span><span class="mini-note__chip">In the file</span></span></div></div><span class="t-card">Link</span><span class="t-small muted">Backlinks written into the file</span></a>
    <a class="menu-card span-4" href="#how"><div class="panel"><div class="mini-note"><span class="mini-note__label">Read</span><span class="mini-note__title">Find the sentence you remember.</span><span class="mini-note__lines"><i></i><i></i><i></i></span><span class="mini-note__chips"><span class="mini-note__chip">Offline</span><span class="mini-note__chip">Sources</span></span></div></div><span class="t-card">Read</span><span class="t-small muted">Search offline, ask with sources</span></a>`;
  const body = `${nav(5, { words: [
    { label: 'App', href: '#how', menu },
    { label: 'Files', href: '#features' },
    { label: 'Links', href: '#note' },
    { label: 'Graph', href: '#graph' },
  ] })}
<main id="top">
  <section class="hero hero--statement bg-halo" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text hero__in">
      <div>
        <a class="pill" href="#note"><span>New</span><span class="muted">Links are written into the file</span></a>
        <h1 id="hero-h">${h1}</h1>
        <p class="hero__lead">Every note is a file in a folder you choose. It links the ideas, stays readable without the app, and runs on macOS, Windows and Linux.</p>
        <div class="btn-row"><a class="btn btn--primary" href="#get">Get the app${arrow}</a><a class="btn btn--secondary" href="#note">See a note</a></div>
      </div>
      <dl class="hero__facts">
        <div><dt>Format</dt><dd>Markdown</dd></div>
        <div><dt>Files</dt><dd>Yours</dd></div>
        <div><dt>Offline</dt><dd>Yes</dd></div>
        <div><dt>Platforms</dt><dd>macOS, Windows, Linux</dd></div>
      </dl>
    </div></div>
  </section>

  ${appFrame({ id: 'how', h2: 'Every note, one window.', lead: 'The list is a folder; the page is a file. The window shows both, with the links beside the words.', link: 'See a note on disk', linkHref: '#note' })}

  <section class="section" id="features" aria-labelledby="features-h">
    <div class="wrap">
      <div class="section-head"><h2 id="features-h">Notes you can read later.</h2><p>The folder is the export, and any editor can open it.</p></div>
      <div class="grid">
        <article class="card card--row card--open span-6">
          <h3>Keep your notes where they are</h3>
          <p>Every note is a Markdown file. Keep it in Google Drive, Dropbox, OneDrive or git, and open it in any editor.</p>
          <div class="panel" style="--p-h: 300px"><div class="stage stage--fade-b"><div class="at-rise fit" style="--fit-max: 380px; --ax: max(24px, 50% - 190px); --ay: 40px">${filesFrag()}</div></div></div>
        </article>
        <article class="card card--row card--open span-6">
          <h3>Ask your own notes</h3>
          <p>A question returns an answer with the note and line it came from. The search runs on your device.</p>
          <div class="panel" style="--p-h: 300px" data-ui-loop><div class="stage stage--fade-b"><div class="at-rise fit" style="--fit-max: 400px; --ax: max(24px, 50% - 200px); --ay: 40px">${chatFrag()}</div></div></div>
        </article>
      </div>
    </div>
  </section>

  <section class="section" id="note" aria-labelledby="note-h">
    <div class="wrap grid grid--top">
      <div class="span-5">
        <h2 id="note-h">A note is a file with links.</h2>
        <p class="t-lead">Open it in Thoughtkeep or in any text editor. The front matter holds the title and folder; the body holds the words and the relative links.</p>
        <ul class="plain-facts"><li>Markdown with front matter</li><li>Links survive a move</li><li>The folder is the backup</li></ul>
        <p><a class="link" href="#graph">See the graph it makes</a></p>
      </div>
      <div class="frame frame--split note-frame span-6 start-7" role="img" aria-label="A note in Thoughtkeep with a backlink and its source">
        <div class="stage">${notesDoc()}</div>
      </div>
    </div>
  </section>

  <section class="section statement" data-moment="word-highlight" aria-label="A second brain that is just a folder">
    <div class="wrap">
      <p class="t-label">One idea, one file</p>
      <p class="mo-wh__text">The notes are files, the links are paths, and the <strong>folder</strong> opens in any editor. That is the whole promise.</p>
      <p class="t-small muted" style="margin-top: var(--s-5)">Open the folder in any editor. Nothing to export.</p>
    </div>
  </section>

  ${splitSection({
    id: 'graph',
    h2: 'See the shape of your notes.',
    lead: 'The graph draws the links that are already in the files. It is a view, not a database, so closing it changes nothing.',
    facts: ['A view of the folder', 'Links are relative paths', 'No separate index'],
    link: 'Get the app',
    linkHref: '#get',
    visual: `<div class="panel diagram-panel" style="--p-h: 380px"><div class="dg" data-dg-still data-diagram='${diagramSpec()}'></div></div>`,
    frameRole: 'A Thoughtkeep folder with project, reading, journal and people notes linked around it',
  })}

  ${getSection({ n: 5, layout: 'form-left', visual: `<div class="panel" style="--p-h: 300px"><div class="stage"><div class="at-rise fit" style="--fit-max: 360px; --ax: max(24px, 50% - 180px); --ay: 40px">${checklistFrag()}</div></div></div>` })}

  ${footer(5, {
    type: 'word',
    closeH2: 'A place for your notes.',
    closeLine: 'Get the app and open the folder you keep. No account, no card.',
    variant: 'footer--statement',
    columns: footerCol('Product', [['How it works', '#how'], ['Files', '#features'], ['Links', '#note']]) + footerCol('Learn', [['Graph', '#graph'], ['Download', '#get']]) + footerCol('More', [['Formats', '#features'], ['Search', '#how'], ['All iterations', '/iterations']]),
  })}
</main>`;
  return { body, extraCSS, uiFrags: ['window', 'doc', 'chat', 'files', 'checklist'], momentId: 'word-highlight', diagram: true };
}

// ---------------------------------------------------------------- render
const pages = { 1: page1, 2: page2, 3: page3, 4: page4, 5: page5 };
for (const n of [1, 2, 3, 4, 5]) {
  const p = pages[n]();
  writePage(n, p.body, p);
}

// favicon + share cards
const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" rx="5" fill="#1f2b4d"/><g fill="#ffffff"><circle cx="6.5" cy="6.5" r="3"/><circle cx="17.5" cy="6.5" r="3"/><circle cx="6.5" cy="17.5" r="3"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></g></svg>`;
fs.writeFileSync(path.join(ROOT, 'public/favicon.svg'), favicon);
fs.mkdirSync(path.join(ROOT, 'public/share'), { recursive: true });
const sharePalettes = {
  1: ['#ffffff', '#1f2b4d', '#f7941d', 'Onest, Arial, sans-serif'],
  2: ['#f6f0eb', '#2c2325', '#9a3c4c', 'Funnel Display, Arial, sans-serif'],
  3: ['#f7f9f8', '#06525c', '#06525c', 'Mona Sans, Arial, sans-serif'],
  4: ['#0c0a08', '#ffffff', '#c9a45a', 'Epilogue, Arial, sans-serif'],
  5: ['#eeecea', '#333231', '#5c6b54', 'Gabarito, Arial, sans-serif'],
};
for (const n of [1, 2, 3, 4, 5]) {
  const [bg, ink, accent, font] = sharePalettes[n];
  const [h1] = titles[n];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="${bg}"/><circle cx="1040" cy="120" r="190" fill="${accent}" opacity=".16"/><text x="80" y="150" fill="${accent}" font-family="${font}" font-size="26" letter-spacing="3">THOUGHTKEEP</text><text x="80" y="300" fill="${ink}" font-family="${font}" font-size="72" letter-spacing="-2">${h1}</text><text x="80" y="380" fill="${ink}" opacity=".7" font-family="${font}" font-size="26">Every note is a Markdown file in a folder you choose.</text><text x="80" y="540" fill="${ink}" opacity=".55" font-family="${font}" font-size="20">macOS · Windows · Linux</text></svg>`;
  fs.writeFileSync(path.join(ROOT, 'public/share', `${n}.svg`), svg);
}
console.log('built public/iterations/1..5.html');
