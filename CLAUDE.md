# CLAUDE.md — Linear Algebra 1 (20109) Interactive Study Hub

## Project Overview

A **static, zero-build, RTL Hebrew interactive study hub (PWA)** for the Open University of Israel course **20109 — Linear Algebra 1**, covering Chapters 1–12 (excluding optional sections `4.7–4.9`, `5.3–5.6`, `6.1`, `6.10`, `7.8`) plus **5 full real exams (25 questions)** with timers, hints, and official solutions.

- **Live site (GitHub Pages):** `https://eyalstav.github.io/study-hub/`
- **Tech stack:** Plain HTML, CSS, vanilla JS (ES6+), KaTeX (`0.16.11` CDN), Heebo + JetBrains Mono (Google Fonts).
- **No build step:** Changes take effect immediately on reload (remember to bump the Service Worker cache version when shipping updates).

## Directory & File Map

```text
study-hub/
├── index.html            # Main app shell, RTL layout, PWA meta tags, script loaders
├── styles.css            # Design system (light & dark themes), layout, widgets, .cv-* diagrams
├── app.js                # Navigation, localStorage state, block renderers, 10 widgets, PWA/SW
├── sw.js                 # Service Worker (network-first for same-origin, offline precache)
├── manifest.json         # PWA manifest (standalone, RTL Hebrew, relative ./ paths)
├── icons/
│   ├── icon-192.png      # PWA icon 192×192 (any maskable)
│   └── icon-512.png      # PWA icon 512×512 (any maskable)
├── start-study-hub.bat   # Local HTTP server launcher (python -m http.server 8765)
├── .nojekyll             # Disables Jekyll processing on GitHub Pages
├── CLAUDE.md             # This developer guide
└── data/
    ├── syllabus.js       # window.SYLLABUS (chapter metadata, groups, badges, subtitles)
    ├── ch01.js..ch12.js  # window.CHAPTER_DATA.chXX (slides, defs, thms, visuals, exercises)
    ├── exams.js          # window.CHAPTER_DATA.exams (strategy slide + 5 full exams)
    └── mastery.js        # window.CHAPTER_DATA.tf_arena (30 T/F, 12 counterexamples, X→Y guide) & review_hub
```

## Architecture & Data Schema

### Global Registries
- `window.SYLLABUS`: Ordered list of chapter metadata (`id`, `group`, `badge`, `title`, `subtitle`, etc.).
- `window.CHAPTER_DATA[chapterId]`: Object `{ id, slides: [...] }`, loaded via `<script>` tags in `index.html`.

### Slide Block Types (`renderSlide` in `app.js`)
Each slide contains `tag`, `title`, `subtitle`, and `blocks: [...]`:
- `html`: Raw HTML snippet (`{ type: 'html', content }`).
- `def` / `thm` / `tip` / `example`: Styled callout boxes (`{ type, label, content, visual? }`).
- `visual`: Standalone compact concept illustration (`{ type: 'visual', title?, svg | html, caption?, dir? }`).
- `videos`: YouTube embeds over HTTP/HTTPS, or clickable thumbnail links on `file://` to avoid YouTube Error 153.
- `widget`: Renders one of the 10 interactive labs (`{ type: 'widget', name, ... }`).
- `quick_check`: Mid-slide mini-practices — supports multiple-choice (`options`, `correct`, `explanation`) and open-ended (`kind: 'open'`, `hint`, `solution`, optional scratchpad + self-check toggle).
- `definitions_deck`: Interactive flashcard/summary deck for chapter definitions (supports `⭐` flagging to `flaggedCards` and a `flagged` filter chip).
- `exercises`: Graded exercises with difficulty badge, source (MMN/exam), single `hint` or progressive step-by-step `hints: [step1, step2, ...]`, collapsible solution, and completion toggle.
- `tf_arena`: True/False ("הוכח או הפרך") arena with chapter/status filters, star-for-review toggle, instant explanation/counterexample panel, and retry (`tfStatus`, `tfReview`).
- `review_hub`: Dynamic Weakness Review Hub collecting all flagged exercises (`review`), starred flashcards (`flaggedCards`), and wrong/starred T/F statements across the entire course.

### Visual Concept Illustrations (`visual`)
- Any `def`, `thm`, `tip`, or `example` block can carry an optional `visual` object:
  ```js
  visual: {
    title: 'כותרת קצרה של ההמחשה',
    svg: `<svg viewBox="0 0 340 120">...</svg>`, // OR html: String.raw`...`
    caption: String.raw`הסבר קצר עם נוסחה $\mathbb{R}^2$`,
    dir: 'ltr' // optional, defaults to 'ltr' (use 'rtl' for Hebrew-first HTML diagrams)
  }
  ```
- Rendered by `renderConceptVisual(visual)` in `app.js` using `.concept-visual` and theme-aware `.cv-*` utility classes in `styles.css`.

### Interactive Widgets (10 total)
`row-reducer` (Ch 1, exact rational + $\mathbb{Z}_5$), `span-2d` (Ch 2), `matrix-lab` (Ch 3), `det-explorer` (Ch 4), `zp-lab` (Ch 5), `complex-roots` (Ch 6), `basis-change` (Ch 8), `eigen-2d` (Ch 11), `gram-schmidt` (Ch 12, exact rational), `exam-timer` (Exams, 180 min + 4-of-5 tracker).

## Key Conventions & Pitfalls

1. **Always use `` String.raw`...` `` for LaTeX strings in JS data files.** Without `String.raw`, JavaScript swallows escapes like `\frac`, `\neq`, `\times`, `\begin`, `\rho`, `\tau`.
2. **Never put KaTeX `$...$` inside `<svg><text>` elements.** KaTeX does not render inside SVG text. Use plain Unicode math symbols (`λ`, `→`, `⊥`, `ℝ²`, `ℤ₅`, `∈`, `⊆`, `≠`, `≤`, `⊕`, `×`, `·`) inside `<svg>`, and reserve KaTeX for `caption` and `html`.
3. **Theme-aware styling only.** Always use existing CSS variables (`--primary`, `--primary-soft`, `--thm-border`, `--ex-border`, `--tip-border`, `--danger-border`, `--surface`, `--surface-alt`, `--text`, `--text-muted`, `--border`) or `.cv-*` classes so diagrams stay crisp in both Light and Dark (`[data-theme="dark"]`) modes.
4. **Preserve `localStorage` schema.** Progress is persisted strictly locally under key `linear_algebra_20109_hub_v1` (`chapterId`, `slideIndex`, `completedSlides`, `exerciseStatus`, `quickChecks`, `flaggedCards`, `tfStatus`, `tfReview`, `ttsRate`, `ttsVoiceURI`, `theme`). Do not rename or break this key.
5. **PWA / Service Worker (`sw.js`).**
   - Keep **all** paths relative (`./`, `icons/icon-192.png`) so GitHub Pages subpath hosting (`/study-hub/`) works properly.
   - Bump `CACHE_NAME` (e.g. `la20109-v2` → `la20109-v3`) when adding files or shipping updates so clients refresh caches cleanly.
   - Never intercept cross-origin requests in `sw.js` (keeps YouTube embeds and CDNs untouched).
6. **Git / Privacy boundary.** The Git repository lives strictly inside `study-hub/`. Never initialize git in or commit files from the parent folder (which contains copyrighted course PDFs, MMNs, and original exam files).
7. **Keyboard shortcuts.** In RTL reading order, `ArrowLeft` advances to the next slide, `ArrowRight` goes back, `F` toggles fullscreen, `R` toggles Hebrew Text-to-Speech read-aloud (Web Speech API with KaTeX-to-Hebrew speech conversion), and `Ctrl+K` (or `Cmd+K` / `/`) opens the global fast search modal (ignored when focus is inside `input`, `textarea`, or `select`, and arrow keys stay scoped to the search modal while it is open).

## Local Testing & Validation

- **Syntax check all JS files:**
  ```powershell
  node --check app.js; node --check sw.js
  Get-ChildItem data\*.js | ForEach-Object { node --check $_.FullName }
  ```
- **Run locally with HTTP (required for YouTube embeds & Service Worker):**
  Double-click `start-study-hub.bat` (launches `python -m http.server 8765` and opens `http://localhost:8765/index.html`).
- **Deploy:** Commit and push changes to `origin main`; GitHub Pages automatically deploys from `main` / `(root)`.
