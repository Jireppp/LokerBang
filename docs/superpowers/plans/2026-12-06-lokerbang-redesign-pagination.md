# LokerBang UI Revamp (Guide Map Capsules · Two-Zone Guide Desk) & Pagination Implementation Plan

> **For agentic workers:** Implement this plan cleanly across `frontend/` while keeping `backend/api.py` and `/api/*` contracts unchanged.

**Goal:** Replace the stiff dark "Rim" telemetry UI with the approved **Guide Map Capsules — Two-Zone Guide Desk** design (`.impeccable/mocks/comp-3.png`) and add full **10 / 25 / 50** pagination (default **10**) across both Table and Card views.

**Architecture:** Client-side state in `App.tsx` coordinates `jobs`, `statusFilter` (shared between sidebar quick-status rows and table filter bar), and scraper polling. `JobTable.tsx` performs memoized filtering, safe page clamping, and slicing (`10 | 25 | 50`). CSS tokens in `tokens.css`, base typography/resets in `base.css`, and Guide Map component styles in `index.css` drive the entire daylight warm-cream visual system.

---

### Task 1: Direction Contract, Fonts, and Design Tokens
**Files:**
- Modify: `frontend/index.html`
- Modify: `frontend/src/tokens.css`
- Modify: `frontend/src/base.css`

**Steps:**
1. Update `frontend/index.html` with `Onest` (400, 500, 600, 700) + `Geist Mono` (400, 500) fonts, updated Indonesian page title, and the mandatory 5-block Impeccable direction contract HTML comment (`c4d6d80e`) as the first child of `<body>`.
2. Replace `frontend/src/tokens.css` with warm daylight Guide Map tokens sampled from `.impeccable/mocks/comp-3.png` and `gardens-board.webp`:
   - `color-scheme: light`
   - `--color-paper: #F5F1E4`, `--color-paper-2: #FAF7EE`, `--color-paper-3: #FCFBF7`, `--color-paper-muted: #EDE7D6`
   - `--color-ink: #1D201B`, `--color-ink-2: #2C2E2A`, `--color-muted: #5A5D55`, `--color-muted-2: #73766D`
   - `--color-rule: rgba(44, 46, 42, 0.16)`, `--color-rule-strong: #2C2E2A`
   - `--color-land: #8ED462`, `--color-coral: #FF8473`, `--color-sun: #F6CC46`, `--color-pond: #58ACE6`, `--color-lilac: #E6B8FA`
   - Radius tokens (`--radius-surface: 20px`, `--radius-card: 14px`, `--radius-pill: 9999px`) and spring/ease motion tokens (`--ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1)`).
3. Update `frontend/src/base.css` for crisp light-mode defaults, tabular numerals, selection/caret/scrollbar styling from the cream/green palette, and `overflow-x: clip`.

### Task 2: Two-Zone Shell, Collapsible Scraper Rail, and Interactive Status Summary
**Files:**
- Modify: `frontend/src/App.tsx`
- Modify: `frontend/src/ScraperControls.tsx`
- Modify: `frontend/src/StatsCards.tsx`

**Steps:**
1. Lift `statusFilter` into `App.tsx` so clicking a status item in the left sidebar (`Semua`, `New`, `Saved`, `Applied`, `Interview`, `Rejected`) filters the main ledger immediately and syncs with the filter dropdown.
2. Refactor `App.tsx` into the `.guide-workspace` two-column layout:
   - Left sticky/compact `.guide-rail` (`296px` on desktop, stacked full-width below `1024px`) with the decorative flat meadow-green organic SVG corner lobe, `LokerBang` wordmark, live sync badge (`Job_Tracker · WIB` / `Cache lokal · WIB`), `ScraperControls`, and `StatsCards` (status & portal summary).
   - Right `.guide-main` holding `JobTable` at top priority.
   - Natural Indonesian UX copy (no robotic "Status mesin" or "Lembar kerja: 10 kolom" phrasing).
3. Refactor `ScraperControls.tsx`:
   - Primary meadow-green capsule CTA `"Tarik Lowongan"` with trailing dark circular `ArrowRight` / `Loader2` chip (`rounded-full`).
   - Secondary outline capsule `"Sinkronkan Sheets"` with `RefreshCw` icon.
   - Collapsible `"Parameter Scraper"` accordion (`aria-expanded`, defaults to `false` so the sidebar fits cleanly above the fold; shows compact summary pills `5 Role`, `2 Lokasi`, `7 Portal` when collapsed, and interactive capsule toggles + live portal state chips when expanded).
   - Compact live telemetry readout below controls.
4. Refactor `StatsCards.tsx` into the sidebar status breakdown list (clickable filter rows with colored circular dots for `New`, `Saved`, `Applied`, `Interview`, `Rejected`, plus `Semua` total and collapsible/compact 7-portal counts).

### Task 3: Pagination (10 / 25 / 50) and Revamped Job Ledger (Table + Card Views)
**Files:**
- Modify: `frontend/src/JobTable.tsx`
- Modify: `frontend/src/index.css`

**Steps:**
1. Add `pageSize` state (`10 | 25 | 50`, default `10`) and `currentPage` state (default `1`) in `JobTable.tsx`.
2. Reset `currentPage` to `1` whenever filters or `pageSize` change; clamp `safePage = Math.min(currentPage, totalPages)` cleanly.
3. Slice `filteredJobs` into `paginatedJobs` and render only `paginatedJobs` in both `Tabel` and `Kartu` views.
4. Add the bottom `.pagination-bar` inside the bordered `.ledger-card`:
   - Left: `Menampilkan 1–10 dari 124 posisi` (using tabular nums).
   - Center: `Per halaman` capsule switcher (`10`, `25`, `50`) with `aria-pressed` and Meadow Green active state.
   - Right: Prev (`ChevronLeft`), numbered page pills with ellipsis for large page counts, Next (`ChevronRight`).
   - Scroll to `#ledger-heading` smoothly on page change when needed.
5. Style status `<select>` controls as flat colored Guide Map capsule pills (`New` coral, `Saved` sun yellow, `Applied` sky blue, `Interview` meadow green, `Rejected` lilac) with crisp `#1D201B` ink, `1px solid #2C2E2A` border, and clear `:focus-visible`.
6. Style `Kartu` (`grid`) view as warm cream-white rounded cards (`14px`) with clean metadata layout and matching capsule controls.

### Task 4: Build, Mechanical Detector, Visual Inspection, Review, and DESIGN.md
**Steps:**
1. Run `npm run build` inside `frontend/` and verify `c4d6d80e` exists in `frontend/dist/index.html`.
2. Run `node C:\Users\penap\.gemini\config\skills\impeccable\scripts\detect.mjs --json frontend/index.html frontend/src/App.tsx frontend/src/JobTable.tsx frontend/src/ScraperControls.tsx frontend/src/StatsCards.tsx frontend/src/tokens.css frontend/src/base.css frontend/src/index.css`.
3. Capture live desktop (`1440x900`) and mobile (`375x812`) screenshots into `.impeccable/review/` using Playwright/headless browser against the built preview/dev server + backend API, inspect them directly, fix any visual/overflow defects, and run the finish review + `DESIGN.md` documentation step.
