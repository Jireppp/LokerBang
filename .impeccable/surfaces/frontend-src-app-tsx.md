---
version: 1
slug: "frontend-src-app-tsx"
primary_target: "frontend/src/App.tsx"
related_targets: ["frontend/src/JobTable.tsx","frontend/src/ScraperControls.tsx","frontend/src/StatsCards.tsx","frontend/src/tokens.css","frontend/src/base.css","frontend/src/index.css","frontend/index.html"]
---

# Surface Brief: LokerBang Dashboard (Two-Zone Guide Desk)

- **Scope & Mode**: Primary web app workspace (`Operate` mode) covering `frontend/src/App.tsx`, `frontend/src/JobTable.tsx`, `frontend/src/ScraperControls.tsx`, `frontend/src/StatsCards.tsx`, `frontend/src/tokens.css`, `frontend/src/base.css`, `frontend/src/index.css`, and `frontend/index.html`.
- **Audience & Job**: Personal daily IT/IoT job seeker in Bandung & Jabodetabek scanning fresh jobs (<= 14 days), filtering by role/portal/location/status, updating application status (`New`, `Saved`, `Applied`, `Interview`, `Rejected`), and periodically running the 7-portal scraper.
- **Approved Comp & Visual World**: `Guide Map Capsules` (`aww2-zoo-gardens-guide-map`), **Two-Zone Guide Desk** (`.impeccable/mocks/comp-3.png`).
  - **Ground**: Warm cream `#F5F1E4` (sampled `#F3EBD9` / `#F5F1E4`).
  - **Sidebar Rail**: Soft warm cream-white `#FAF7EE` (`rounded-[20px]`), subtle corner meadow-green SVG lobe `#8ED462` at top-left, crisp `1.5px` ink border on inner Parameter Scraper accordion.
  - **Main Ledger Surface**: Warm ivory `#FCFBF7` (`rounded-[20px]`, `1.5px solid #2C2E2A`), horizontal hairline rules `rgba(44, 46, 42, 0.14)`.
  - **Ink & Accents**: Deep charcoal-olive ink `#2C2E2A` (primary text `#1D201B`, muted olive-slate `#5A5D55`); Meadow Green `#8ED462` (primary CTA & active page/size), Coral `#FF8473` (`New`), Sun Yellow `#F6CC46` (`Saved`), Sky Blue `#58ACE6` (`Applied`), Meadow Green `#8ED462` (`Interview`), Lilac `#E6B8FA` (`Rejected`) — all paired with dark ink `#1D201B` for >= 6.8:1 contrast.
  - **Typography**: `Plus Jakarta Sans` or `Onest` (clean geometric grotesk matching `gardens-board.webp`) + `Geist Mono` strictly for tabular numbers/dates.
- **Inventory & Media**:
  - Top-left decorative organic green corner lobe in sidebar: inline **semantic SVG** path (clipped cleanly inside the `overflow: hidden` rounded sidebar card).
  - Primary CTA `"Tarik Lowongan"` with trailing dark circular arrow chip (`→`) that glides on hover (`cubic-bezier(0.34, 1.56, 0.64, 1)`, 280–400ms, reduced-motion safe): **semantic HTML button + Lucide icon**.
  - Collapsible `"Parameter Scraper"` accordion (collapsed by default on load so status breakdown & actions stay compact, auto-expandable/toggleable, expands or shows live portal pill progress when scraping): **semantic HTML `<button aria-expanded>` + `<fieldset>`**.
  - Interactive status summary list in sidebar (`New`, `Saved`, `Applied`, `Interview`, `Rejected` + `Total`) that also acts as quick-filter clicks: **semantic HTML buttons**.
  - Main workspace: Heading + search pill + Role/Portal/Wilayah/Status capsule selects + `Tabel | Kartu` segmented capsule toggle + spacious Table / Card view + **Pagination bar (`10 | 25 | 50` selector pills, default `10`, Prev/Next + numbered page buttons with ellipsis + range counter `1–10 dari N posisi`)**: **semantic HTML/CSS + Lucide icons**.
- **Constraints**: Preserve all existing `/api/*` endpoints, 5 roles, 2 location groups, 7 portals, 5 statuses, Indonesian microcopy, and responsive mobile layout (sidebar stacks cleanly above ledger below `1024px`).
