# FrontendPrep — Frontend Engineering Interview Workspace

An Artifact-styled, strictly typed **TypeScript + React 19 + Redux Toolkit + Tailwind CSS v4** workspace for structured frontend interview preparation across **262 questions** and **16 tracks**.

## Highlights

- **Artifact Design System:** Warm paper-and-ink light mode (`#F7F5F0` / `#FFFFFF`) and obsidian dark mode (`#111110` / `#1B1917`) accented with terracotta copper (`#C25934` / `#DE734E`), clean specification headers, and tabular monospace metadata.
- **16 Complete Curriculum Tracks:**
  - `JavaScript Core` (43), `JavaScript Advanced` (30), `React Basics` (36), `React Advanced` (15)
  - `Performance` (20), `State Management` (10), `Browser & DOM` (12), `CSS & Styling` (12)
  - `TypeScript` (14), `Testing` (10), `Build Tools` (10), `System Design` (10)
  - `Coding Challenges` (15), `Security` (5), `Architecture` (5), `Real-World Scenarios` (15)
- **Interactive Question Explorer:** URL-synced filters (`section`, `level`, `priority`, `status`, `bookmarked`, `q`, `sort`, `order`, `page`), natural ID & rank sorting, list/grid views, pagination, and one-click status cycling directly on cards.
- **Self-Quiz & Practice Timer:** Toggleable answer explanations & key interview points (`R`), built-in countdown practice timer, editable personal notes (`Cmd/Ctrl + Enter` to save), and keyboard navigation (`←` / `→`, `B`, `1`–`3`, `/`).
- **8-Week Guided Study Plan:** Live per-week track completion, persisted active-week selection, and direct links to matching question bank filters.
- **Dashboard & Analytics:** Interactive Recharts breakdowns with click-to-drill-down, persisted daily goal & study streak tracking, activity popover, and JSON export / progress reset.

## Tech Stack

- **Language:** TypeScript (`strict: true`)
- **Frontend:** React 19, React Router v7, Tailwind CSS v4, Recharts, React Hot Toast, React Icons
- **State & Persistence:** Redux Toolkit (`questions`, `filters`, `progress`, `theme` slices) with `localStorage` persistence
- **Tooling & Testing:** Vite 8, Oxlint, Vitest + React Testing Library, `vite-plugin-pwa` (Workbox offline cache), GitHub Actions CI & GitHub Pages

## Folder Structure

```text
├── .githooks/
│   └── pre-push                    # Runs typecheck, lint, and tests before git push
├── .github/workflows/
│   ├── ci.yml                      # PR & branch CI (typecheck, lint, test, build)
│   └── deploy-pages.yml            # Verified production deploy to GitHub Pages
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts                  # Vite + PWA manifest/Workbox + configurable base path
├── vitest.config.ts                # jsdom test environment configuration
├── postcss.config.js
├── public/
│   ├── favicon.svg
│   ├── pwa-192x192.png
│   └── pwa-512x512.png
└── src/
    ├── App.tsx                     # Router root (basename-aware for GitHub Pages)
    ├── main.tsx                    # React entry, theme bootstrap & service worker registration
    ├── index.css                   # Tailwind v4 setup & Artifact design tokens
    ├── vite-env.d.ts
    ├── pwa/
    │   └── registerSw.tsx          # Offline readiness & update reload toast
    ├── test/
    │   └── setup.ts                # Vitest + Testing Library DOM setup
    ├── types/
    │   └── index.ts                # Core domain & Redux state interfaces
    ├── data/
    │   ├── questions.ts            # Combined 262-question bank, options & 8-week plan
    │   └── sections/
    │       ├── javascript.ts       # JS Core & JS Advanced
    │       ├── reactAndState.ts    # React Basics, React Advanced, Performance, State
    │       ├── platformFoundations.ts # Browser & DOM, CSS, TypeScript, Testing, Tooling
    │       └── systemAndCoding.ts  # System Design, Coding, Security, Arch, Scenarios
    ├── hooks/
    │   └── useLocalStorage.ts      # Typed storage & debounce hooks
    ├── store/
    │   ├── index.ts                # Redux store configuration & RootState/AppDispatch types
    │   ├── hooks.ts                # Typed useAppDispatch / useAppSelector hooks
    │   └── slices/
    │       ├── filtersSlice.ts     # Search, filter, sort state
    │       ├── progressSlice.ts    # Persisted daily goal, streak & stats
    │       ├── questionsSlice.ts   # Question progress map & localStorage migration
    │       └── themeSlice.ts       # Light/dark theme state
    ├── utils/
    │   └── helpers.ts              # Filtering, natural sorting, formatting & JSON export
    ├── assets/
    │   ├── hero-artifact.jpg       # Editorial hero blueprint illustration
    │   └── workflow-artifact.jpg   # Editorial study workflow illustration
    ├── components/
    │   ├── ui/                     # Reusable badges, search bar, spinner, empty state
    │   ├── layout/                 # AppShell, Header, Sidebar, Footer
    │   ├── landing/                # LivePracticeWidget, InteractiveTracksSection, WorkflowShowcase
    │   ├── dashboard/              # ProgressChart widget
    │   ├── questions/              # QuestionFilters, QuestionItem
    │   └── study-plan/             # WeekCard
    └── pages/
        ├── LandingPage.tsx         # / (Overview & interactive track preview)
        ├── DashboardPage.tsx       # /dashboard
        ├── QuestionsPage.tsx       # /questions
        ├── QuestionDetailPage.tsx  # /question/:id
        ├── StudyPlanPage.tsx       # /study-plan
        └── AnalyticsPage.tsx       # /progress
```

## Getting Started

```bash
npm install
npm run dev        # Start local Vite dev server (http://localhost:3000)
```

## Scripts

```bash
npm run dev        # Start development server
npm run typecheck  # Run TypeScript check
npm run lint       # Run Oxlint across the repository
npm test           # Run Vitest unit & integration test suite
npm run test:watch # Run Vitest in watch mode
npm run build      # Build production bundle into dist/ (set VITE_BASE_PATH=/repo/ for subpath hosting)
npm run preview    # Preview production build locally
```

## Hosting on GitHub Pages

Pushes to `main` automatically run `.github/workflows/deploy-pages.yml` (`typecheck`, `lint`, `test`, subpath build with `VITE_BASE_PATH=/frontend_interview-prep/`, SPA `404.html` fallback, and Workbox PWA asset caching) and deploy to:

`https://prabhanjansp.github.io/frontend_interview-prep/`
