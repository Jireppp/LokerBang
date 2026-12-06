---
name: Loker(end)
description: Two-Zone Guide Desk visual system built on flat warm-cream stationery, crisp charcoal-olive borders, and color-coded Guide Map capsules for daily job tracking.
colors:
  meadow-land: "#8ed462"
  meadow-land-hover: "#7ec950"
  guide-coral: "#ff8473"
  sun-yellow: "#f6cc46"
  sky-pond: "#58ace6"
  soft-lilac: "#e6b8fa"
  fresh-moss: "#2a7221"
  alert-brick: "#c63628"
  warm-cream: "#f5f1e4"
  ivory-rail: "#faf7ee"
  crisp-parchment: "#fcfbf7"
  sand-hover: "#ede7d6"
  ink-charcoal: "#1d201b"
  ink-olive: "#2c2e2a"
  muted-olive: "#5a5d55"
  subtle-olive: "#6f7269"
  rule-hairline: "rgba(44, 46, 42, 0.14)"
  rule-row: "rgba(44, 46, 42, 0.08)"
typography:
  display:
    fontFamily: "Onest, ui-sans-serif, system-ui, -apple-system, sans-serif"
    fontSize: "1.625rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Onest, ui-sans-serif, system-ui, -apple-system, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Onest, ui-sans-serif, system-ui, -apple-system, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "normal"
  body:
    fontFamily: "Onest, ui-sans-serif, system-ui, -apple-system, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "normal"
  label:
    fontFamily: "Onest, ui-sans-serif, system-ui, -apple-system, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "normal"
rounded:
  card: "14px"
  surface: "20px"
  pill: "9999px"
spacing:
  2xs: "4px"
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  2xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.meadow-land}"
    textColor: "{colors.ink-charcoal}"
    typography: "{typography.title}"
    rounded: "{rounded.pill}"
    padding: "5px 6px 5px 18px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.meadow-land-hover}"
  button-secondary:
    backgroundColor: "{colors.crisp-parchment}"
    textColor: "{colors.ink-charcoal}"
    typography: "{typography.title}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
    height: "44px"
  button-secondary-hover:
    backgroundColor: "{colors.sand-hover}"
  input-search:
    backgroundColor: "{colors.crisp-parchment}"
    textColor: "{colors.ink-charcoal}"
    typography: "{typography.title}"
    rounded: "{rounded.pill}"
    padding: "6px 14px 6px 36px"
    height: "38px"
  select-capsule:
    backgroundColor: "{colors.crisp-parchment}"
    textColor: "{colors.ink-charcoal}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "6px 26px 6px 12px"
    height: "38px"
  status-pill:
    backgroundColor: "{colors.ivory-rail}"
    textColor: "{colors.ink-charcoal}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "4px 26px 4px 12px"
    height: "32px"
    width: "112px"
  view-segmented-active:
    backgroundColor: "{colors.ink-charcoal}"
    textColor: "{colors.crisp-parchment}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "4px 11px"
    height: "32px"
  rail-stat-item:
    backgroundColor: "{colors.crisp-parchment}"
    textColor: "{colors.ink-charcoal}"
    typography: "{typography.title}"
    rounded: "{rounded.card}"
    padding: "6px 12px"
    height: "36px"
  card-ledger:
    backgroundColor: "{colors.crisp-parchment}"
    textColor: "{colors.ink-olive}"
    rounded: "{rounded.surface}"
  card-job:
    backgroundColor: "{colors.crisp-parchment}"
    textColor: "{colors.ink-olive}"
    rounded: "{rounded.card}"
    padding: "16px"
  rail-container:
    backgroundColor: "{colors.ivory-rail}"
    textColor: "{colors.ink-charcoal}"
    rounded: "{rounded.surface}"
    padding: "24px 16px 16px"
    width: "300px"
---

# Design System: Loker(end)

## Overview

**Creative North Star: "The Guide Map Desk"**

Loker(end) is a warm, daylight stationery workspace built for daily job-hunting focus without visual fatigue. Inspired by fold-out park guide maps and tactile index ledgers, the interface replaces cold dark telemetry boxes and rigid 0px edges with flat warm-cream paper surfaces, rounded capsule controls, and crisp charcoal-olive linework.

The spatial model separates persistent controls from high-frequency scanning: a sticky 300px ivory rail on the left houses scraper actions, collapsible parameters, and status counts under a single organic meadow-green corner lobe, while the wide right column leads immediately with the active job ledger, one-line capsule filters, and 10/25/50 pagination. Color is flat and functional—five distinct Guide Map hues encode application stages and parameter groups at a glance while keeping high-contrast ink legibility across every pill.

**Key Characteristics:**
- Warm daylight stationery ground paired with tiered ivory and crisp-parchment surfaces rather than dark-mode or glossy glass layers.
- Flat, saturated Guide Map capsule hues anchored by charcoal-olive ink and crisp 1.5px outlines.
- Two-zone asymmetric workspace where the active job ledger occupies the dominant canvas and scraper controls stay tucked in a collapsible left rail.
- Single geometric sans-serif family (`Onest`) with tabular numerals (`tabular-nums`) for effortless vertical scanning of dates, counts, and row numbers.
- Concentric rounded geometry: 20px outer surfaces, 14px internal cards, and full-pill capsules for every interactive filter, status stage, and action button.

## Colors

The palette pairs warm cream stationery neutrals with five flat, high-contrast Guide Map hues that separate application stages, parameter groups, and live run states without relying on gradients.

### Primary
- **Meadow Land** (`#8ed462`): Primary brand accent used for the organic rail corner lobe, the primary `Tarik Lowongan` capsule CTA, active pagination pills (`10 / 25 / 50` and active page number), the `Interview` status pill, and `done` / Google Sheets connected status dots.
- **Meadow Land Hover** (`#7ec950`): Hover fill for the primary capsule CTA, deepening the meadow green slightly on pointer hover without shifting text contrast.

### Secondary
- **Guide Coral** (`#ff8473`): Categorical hue for `New` job status pills, active `scraping` indicator dots, and the 25%-tinted background base of inline error banners.
- **Sun Yellow** (`#f6cc46`): Categorical hue for `Saved` job status pills, location parameter chips and summary pills, and the hover state of the filter reset pill.
- **Sky Pond** (`#58ace6`): Categorical hue for `Applied` job status pills, parallel portal parameter chips and summary pills, and idle active portal dots.
- **Soft Lilac** (`#e6b8fa`): Categorical hue for `Rejected` job status pills, and target role parameter chips and summary pills.

### Tertiary
- **Fresh Moss** (`#2a7221`): Semantic positive text accent applied exclusively to fresh posting timestamps (`Hari ini` or `<= 3h lalu`) in the ledger table and job cards.
- **Alert Brick** (`#c63628`): Semantic error stroke applied to the crisp 1.5px border of inline status-update failure banners.

### Neutral
- **Warm Cream** (`#f5f1e4`): Root canvas ground of `.guide-shell` behind both workspace zones and the flat card grid.
- **Ivory Rail** (`#faf7ee`): Elevated left guide rail background, table header row, pagination footer bar, inactive parameter chips, portal badges, and table row hover surface.
- **Crisp Parchment** (`#fcfbf7`): Brightest paper surface for the main bordered ledger card, individual job cards, parameter accordion box, search input, select capsules, secondary buttons, and primary button arrow-chip icon.
- **Sand Hover** (`#ede7d6`): Subtle warm hover fill for secondary buttons, rail status-filter buttons, select capsules, pagination buttons, and skeleton shimmer midpoints.
- **Ink Charcoal** (`#1d201b`): Primary foreground for headings, table titles, focus outlines (`2px solid`), active segmented-control fills, primary CTA arrow chip fill, and text inside all colored Guide Map pills.
- **Ink Olive** (`#2c2e2a`): Secondary ink for table body cells, inactive rail status rows, and all crisp 1.5px structural borders (`--color-rule-strong`).
- **Muted Olive** (`#5a5d55`): Secondary metadata text for table column headers, company names, timestamps, inactive segmented tabs, and rail telemetry notes.
- **Subtle Olive** (`#6f7269`): Quiet placeholder text inside the search capsule input.
- **Rule Hairline** (`rgba(44, 46, 42, 0.14)`): 1px internal dividers, rail section separators, portal badge borders, and inactive parameter chip strokes.
- **Rule Row** (`rgba(44, 46, 42, 0.08)`): Ultra-light 1px horizontal rules separating rows inside the job ledger table.

### Named Rules
**The Ink-On-Map-Hue Rule.** Every Guide Map capsule hue (`#8ed462`, `#ff8473`, `#f6cc46`, `#58ace6`, `#e6b8fa`) always carries `#1d201b` dark ink text—never white text—preserving >= 6.8:1 contrast across all status pills and parameter chips.

**The Semantic Hue Mapping Rule.** Each of the five Guide Map hues maps to a fixed application stage and parameter group (`New` = Coral, `Saved` = Sun, `Applied` = Pond, `Interview` = Land, `Rejected` = Lilac; Roles = Lilac, Locations = Sun, Portals = Pond); never swap or invent ad-hoc pill colors.

## Typography

**Display Font:** Onest (with `ui-sans-serif, system-ui, -apple-system, sans-serif`)
**Body Font:** Onest (with `ui-sans-serif, system-ui, -apple-system, sans-serif`)
**Numeric Treatment:** Tabular numerals via `.num` (`font-variant-numeric: tabular-nums`)

**Character:** A single clean geometric grotesque (`Onest`, weights 400–700) keeps the workspace unified and readable during rapid daily scanning, relying on tight display tracking (`-0.03em` to `-0.04em`), disciplined weight jumps, and tabular numerals rather than a contrasting serif or monospace face.

### Hierarchy
- **Display** (`700`, `1.625rem` / `26px`, `line-height: 1.1`, `letter-spacing: -0.03em`): Page heading (`Daftar Lowongan Aktif`) and the left-rail `Loker(end)` wordmark (which pairs `Loker` in `#1d201b` with `(end)` in a `#1d201b` capsule pill carrying `#8ed462` text, tightening tracking to `-0.04em` with `line-height: 1`).
- **Headline** (`600`, `1.125rem` / `18px`, `line-height: 1.25`, `letter-spacing: -0.03em`): Card-view job titles and empty-state headline messages.
- **Title** (`600`, `0.875rem` / `14px`, `line-height: 1.25`): Table job titles, capsule CTA buttons, collapsible `Parameter Scraper` trigger, active rail status rows, and search input text.
- **Body** (`400` / `500`, `0.9375rem` / `15px` root and `0.875rem` / `14px` ledger cells, `line-height: 1.5`): Default document body, table metadata columns, and descriptive feedback text (`max-width: 52ch` on empty states).
- **Label** (`600` / `500`, `0.75rem` / `12px`, `line-height: 1.4`): Status pills, filter select capsules, parameter chips, portal badges, table column headers (`<th>`), pagination controls, and rail telemetry captions.

### Named Rules
**The Tabular Ledger Rule.** Every numeric counter, row index, date stamp, elapsed timer, and pagination range carries `.num` (`font-variant-numeric: tabular-nums`) so numbers align cleanly down table columns and never jitter during live scraping.

**The Single-Family Rhythm Rule.** Use weight (`500`, `600`, `700`) and subtle size steps (`12px` -> `14px` -> `18px` -> `26px`) within `Onest` for hierarchy—never introduce uppercase kickers, wide-tracked eyebrows, or monospace overrides inside the ledger.

## Layout

The desktop shell (`max-width: 1440px`, centered with `28px` horizontal gutter) uses a two-column CSS Grid (`300px minmax(0, 1fr)`, `24px` gap) that prioritizes immediate visibility of the job ledger in the first viewport:

- **Left Guide Rail (`300px` sticky, `top: 16px`):** Compact vertical stack (`16px` gap) holding the brand mark, action capsules, collapsible `Parameter Scraper` box, live telemetry line, and clickable status counts.
- **Right Main Ledger (`minmax(0, 1fr)`):** Compact `10px` vertical stack containing the heading row, one-line search + capsule filter toolbar (`38px` controls), main ledger table or 2-column card grid (`16px` gap), and `10 / 25 / 50` pagination footer.
- **Spacing Rhythm:** Built on a `4px / 8px` scale (`4px`, `8px`, `12px`, `16px`, `24px`, plus `48px` vertical padding inside empty states).
- **Responsive Breakpoints:**
  - `<= 64rem` (`1024px`, gutter `20px`): Grid collapses to single column (`minmax(0, 1fr)`), rail unsticks, action buttons wrap side-by-side (`flex: 1 1 200px`), and status counts form a 3-column grid.
  - `<= 40rem` (`640px`, gutter `14px`): Card view collapses to 1 column; status counts form a 2-column grid; table headers and `#` indices hide while rows transform into 2-column grid cards; interactive touch targets expand to `40px–44px` minimum height.

### Named Rules
**The Ledger-First Viewport Rule.** The job ledger and filter toolbar start directly at the top of the right main column without hero banners or stat-card rows above them; scraper parameters remain collapsed by default until toggled or actively scraping.

## Elevation & Depth

Loker(end) uses a flat stationery layering model with whisper-soft ambient shadows and crisp ink borders rather than heavy drop shadows, hard offset borders, or frosted glass:

- **Ground vs. Rail vs. Ledger:** Depth comes primarily from surface value steps (`#f5f1e4` Warm Cream ground -> `#faf7ee` Ivory Rail -> `#fcfbf7` Crisp Parchment ledger and cards) paired with `1.5px solid #2c2e2a` outlines on primary working surfaces.
- **Borderless Soft-Lifted Rail:** The left `.guide-rail` carries no outer border and relies on `--shadow-soft` to separate from the cream ground.

### Shadow Vocabulary
- **Card Ambient** (`box-shadow: 0 2px 10px rgba(44, 46, 42, 0.04)`): Subtle grounding under `.ledger-card`, `.job-card`, and standalone `.pagination-bar--standalone`.
- **Rail Soft** (`box-shadow: 0 6px 20px rgba(44, 46, 42, 0.07)`): Soft ambient elevation for the borderless `.guide-rail` and hover state of `.btn-capsule--primary`.

### Named Rules
**The Zero-Nested-Cards Rule.** In card view (`.cards-grid`), individual `.job-card` items sit directly on the `#f5f1e4` Warm Cream ground—never wrapped inside an outer `.ledger-card` shell.

**The Micro-Motion Discipline Rule.** Transitions remain snappy (`150ms` `cubic-bezier(0.16, 1, 0.3, 1)` for color/background; `240ms` for accordion collapse and arrow nudges), and `@media (prefers-reduced-motion: reduce)` collapses all animations and transitions to `0.01ms`.

## Shapes

Every surface, control, and badge follows a strict three-tier rounded geometry paired with two border weights:

- **Outer Surfaces (`20px` radius):** `.guide-rail`, `.ledger-card`, and `.pagination-bar--standalone`.
- **Nested & Grid Cards (`14px` radius):** `.param-box`, `.job-card`, `.rail-stat-btn`, `.rail-portals__dl`, `.error-banner`, and `.skeleton-row`.
- **Full Capsules (`9999px` pill radius):** Action buttons, search input, filter `<select>` capsules, segmented view toggle, `status-pill` dropdowns, `portal-pill` tags, parameter chips, summary pills, pagination buttons, and `9px` circular status dots.
- **Stroke Hierarchy:** Primary interactive capsules, accordion box, ledger shell, and job cards use `1.5px solid #2c2e2a` (`--rule-crisp`), while internal dividers, table rules, and passive portal pills use `1px solid rgba(44, 46, 42, 0.14)` (`--rule-hair`).
- **Signature Corner Lobe:** A single organic `#8ed462` SVG wave (`156px x 86px`, `viewBox="0 0 220 120"`) is clipped flush into the top-left corner of `.guide-rail` behind the `Loker(end)` wordmark.

### Named Rules
**The Three-Tier Radius Rule.** Only three radii exist across the UI: `20px` for major workspace containers, `14px` for nested panels and item cards, and `9999px` for interactive pills and badges.

## Components

### Buttons
Tactile full-pill (`9999px`) controls with `44px` minimum height and subtle `1px` downward press feedback on `:active`.
- **Shape:** Full pill (`9999px` radius), `min-height: 44px`.
- **Primary (`.btn-capsule--primary`):** Borderless `#8ed462` fill with `#1d201b` `14px` semibold centered label (`padding: 5px 6px 5px 18px`) and a trailing `32px` `#1d201b` circular chip holding a `#fcfbf7` arrow or spinner icon.
- **Hover / Focus:** Background shifts to `#7ec950` with `--shadow-soft` and a `2px` rightward nudge on the trailing chip; keyboard focus shows a `2px solid #1d201b` ring (`outline-offset: 2px`).
- **Secondary (`.btn-capsule--secondary` / `.reset-pill`):** `#fcfbf7` fill with `1.5px solid #2c2e2a` stroke, `#1d201b` medium/semibold label (`padding: 8px 16px`), shifting to `#ede7d6` (or `#f6cc46` on `.reset-pill`) on hover.

### Chips
Color-coded Guide Map capsules that communicate stage, category, or active toggle state at a glance.
- **Style:** `9999px` radius, `12px` semibold `#1d201b` text; `.status-pill` (`min-width: 112px`, `min-height: 32px`, `1px solid #2c2e2a`) maps each stage to its semantic hue (`New` Coral, `Saved` Sun, `Applied` Pond, `Interview` Land, `Rejected` Lilac); `.portal-pill` uses `#faf7ee` with `1px solid rgba(44, 46, 42, 0.14)`.
- **State:** Collapsible `.param-chip` buttons (`min-height: 30px`) rest in `#faf7ee` with muted text and `1px` hairline border, activating into solid Lilac/Sun/Pond with `1.5px solid #2c2e2a` border and `#1d201b` semibold text; when collapsed, `.summary-pill` badges display active counts in matching hues without borders.

### Cards / Containers
Clean paper containers separating navigation controls from scannable data.
- **Corner Style:** `20px` (`--radius-surface`) on `.guide-rail` and `.ledger-card`; `14px` (`--radius-card`) on `.param-box` and `.job-card`.
- **Background:** `#faf7ee` on `.guide-rail`; `#fcfbf7` on `.ledger-card`, `.param-box`, and `.job-card`.
- **Shadow Strategy:** `--shadow-soft` on borderless `.guide-rail`; `--shadow-card` on bordered `.ledger-card` and `.job-card`.
- **Border:** Borderless on `.guide-rail`; `1.5px solid #2c2e2a` on `.ledger-card`, `.param-box`, and `.job-card`.
- **Internal Padding:** `24px 16px 16px` inside `.guide-rail`; `16px` inside `.job-card`; `12px` inside `.param-box`.

### Inputs / Fields
Crisp parchment capsules designed to sit on a single horizontal toolbar line on desktop (`>= 1376px`) and expand cleanly on mobile.
- **Style:** `1.5px solid #2c2e2a`, `#fcfbf7` background, `9999px` pill radius, `min-height: 38px` (`44px` at `<= 40rem`); `.search-capsule__input` pairs a left `15px` search icon with `padding: 6px 14px 6px 36px`; `.select-capsule` uses custom SVG chevron background-image (`padding: 6px 26px 6px 12px`).
- **Focus:** Global `2px solid #1d201b` focus-visible ring with `2px` offset; hover shifts background to `#faf7ee` (search) or `#ede7d6` (select).
- **Error / Disabled:** Status-update errors appear in an inline `.error-banner` (`14px` radius, `1.5px solid #c63628`, 25% Coral tint); disabled buttons and selects drop to `0.55–0.6` opacity.

### Navigation
Rail status filtering, view-mode switching, and pagination controls share unified active indicators.
- **Style & States:** Left-rail `.rail-stat-btn` items (`14px` radius, `min-height: 36px`, `6px 12px` padding) stay transparent at rest, warm to `#ede7d6` on hover, and highlight with `#fcfbf7` fill + `1.5px solid #2c2e2a` border when `is-selected`. The `.view-segmented` switch wraps `Tabel` and `Kartu` buttons inside a `1.5px` bordered `#fcfbf7` pill track (`#1d201b` active pill with `#fcfbf7` text). The `.pagination-bar` (`#faf7ee` footer) pairs a `10 / 25 / 50` size group and numeric page pills where active items fill with `#8ed462` Meadow Land.

## Do's and Don'ts

### Do:
- **Do** keep `#1d201b` dark ink text on every colored Guide Map capsule (`#8ed462`, `#ff8473`, `#f6cc46`, `#58ace6`, `#e6b8fa`) to preserve high daytime contrast.
- **Do** anchor primary ledger containers, job cards, and interactive capsules with `1.5px solid #2c2e2a` borders and stick strictly to the three-tier radius scale (`20px`, `14px`, `9999px`).
- **Do** apply `.num` (`font-variant-numeric: tabular-nums`) to every count, date, timer, and pagination indicator.
- **Do** keep `Parameter Scraper` collapsed by default in the left rail so the active job ledger dominates the first viewport.

### Don't:
- **Don't** introduce dark-mode surfaces, hard offset neobrutalist shadows, glassmorphism blurs, or sharp `0px` corners.
- **Don't** wrap `.cards-grid` items inside an outer `.ledger-card` container; job cards sit directly on the `#f5f1e4` Warm Cream ground.
- **Don't** add uppercase tracked eyebrow kickers or swap out `Onest` for decorative/monospace display fonts inside the ledger.
- **Don't** invent new status or parameter hues outside the five established Guide Map colors.
