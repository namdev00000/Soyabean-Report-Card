# Project Plan & Build Log — Soybean Annual Crop Income Report Card

This document records **how the project was architected and built**, the **iteration of changes** across development phases, and a **future open-source roadmap** for contributors.

---

## 1. Architectural Plan & Design Goals

Before writing code, the design centered on real-world constraints faced by farmers in rural Maharashtra:

1. **Zero-Friction & 100% Offline Reliability**
   - No backend server, no login wall, no npm/webpack build pipeline, and no external CDN scripts (icons, fonts fallbacks, data, and PDF generation all run locally in the browser).
2. **Marathi-First, Bilingual Accessibility**
   - Default to Marathi (`mr`) using natural agricultural terminology (*खरीप*, *बीबीएफ*, *कोळपणी*, *खुरपणी*, *नाफेड*, *ई-पीक पाहणी*), with an instant toggle to English (`en`) for broader usability and open-source adoption.
3. **Structured Agricultural Workflow**
   - Unify the complete Kharif Soybean lifecycle (June – October) into 5 focused modules: Farmer Profile → 9-Stage Checklist → 10-Stage Date-Driven Schedule → Expense & Yield Income Report Card → Situation-Based Risk Guide.
4. **Paper-Ready Output Without Server Dependencies**
   - Farmers often need physical or WhatsApp-shareable copies for personal records, Krishi Seva Kendra, or crop insurance documentation—requiring native browser **Print**, **PNG**, and **multi-page PDF** exports directly from the browser.
5. **High-Contrast Ergonomics**
   - Pure White (`#FFFFFF`) daylight mode for bright outdoor field readability and Pure Black (`#000000`) dark mode for low-light evening entry, driven automatically by **Indian Standard Time (IST)**.

---

## 2. How We Built It (Module Breakdown)

The codebase is organized as clean, decoupled IIFE modules attached to `window`, loaded in strict dependency order inside `index.html`:

| Load Order | Module | Responsibility |
| :--- | :--- | :--- |
| 1 | `js/icons.js` (`AppIcons`) | Inline SVG path registry (agricultural icons like `tractor`, `sprayer`, `fertilizer`, `wheat`, `rupeeHand`, plus UI icons) and raw `Path2D` getter for Canvas export. |
| 2 | `js/i18n.js` (`AppI18n`) | Centralized `DICT` for `mr` and `en`, template variable replacement (`{q}`, `{r}`, `{count}`, `{name}`), and `pick({ mr, en })` helper for data objects. |
| 3 | `js/data.js` (`AppData`) | Immutable domain knowledge base: `CHECKLIST_STAGES` (9 stages, 32 items), `SCHEDULE_TASKS` (10 tasks with `offsetDays`), `EXPENSE_ITEMS` (17 items), `BENEFIT_ITEMS` (2 items), `RECEIPT_ITEMS` (5 items), and `RISK_SCENARIOS` (5 scenarios). |
| 4 | `js/theme.js` (`AppTheme`) | Theme resolver supporting `light`, `dark`, and `system` (using `Intl.DateTimeFormat` with `timeZone: "Asia/Kolkata"` to auto-switch at 6:00 AM / 6:00 PM IST via a 30s interval). |
| 5 | `js/storage.js` (`AppStorage`) | Multi-record store (`soybean_report_cards_v1`) supporting create, switch, duplicate, delete, and backward-compatible schema normalization (e.g., ensuring `production` exists on legacy records). |
| 6 | `js/export.js` (`AppExport`) | Financial aggregator (`computeTotals`), INR formatting (`en-IN` grouping), print HTML generator (`buildPrintHtml`), offscreen A4 Canvas renderer (`1240 × 1754` px), and custom pure-JS **PDF 1.4** byte builder (`buildPdfBlobFromCanvases`). |
| 7 | `js/app.js` | Application controller: renders all 5 views, binds delegated `input`/`change`/`click` events, syncs sidebar live metrics, manages modals (Registry, JSON Backup, Delete Confirmation), and handles toast feedback. |

### Styling Architecture
- **`css/tokens.css`**: Defines `:root[data-resolved-theme="light"]` and `:root[data-resolved-theme="dark"]` color tokens, spacing radii, and Devanagari-prioritized font stacks.
- **`css/layout.css`**: Implements the sticky top bar, collapsible desktop sidebar (`268px` ↔ `74px`), and responsive `< 900px` mobile bottom navigation bar.
- **`css/components.css`**: Styles the welcome screen, green report banners, stat cards, progress tracks, checklist cards, rupee inputs with `N/A` toggles, modals, and `< 700px` mobile card-table transformations.
- **`css/print.css`**: Enforces `@page { size: A4 portrait; margin: 10mm; }`, hides interactive chrome (`.no-print`), and formats `#print-area` with signature lines and page breaks.

---

## 3. Iteration of Changes

*(Reconstructed from codebase architecture, module comments, and schema migrations)*

### Iteration 1 — Digitizing the 8-Page PDF Concept into a 5-Module Web App
- Translated the structured 8-page Kharif Soybean workbook (`js/data.js`: *"Extracted from PDF Pages 1-8"*) into interactive HTML/CSS/JS modules:
  - Farmer & Farm Details form
  - 9-stage, 32-item Management Checklist with `⭐ Important` markers and filter chips
  - 10-stage Crop Schedule with sowing-date offset auto-calculation (`offsetDays`)
  - 17-item Kharif Expense table + 5 receipt checkboxes + season notes
  - 5-scenario Risk & Immediate Action Guide with regional loss-cause poll
- Built `js/icons.js` with inline vector icons for offline reliability without external icon fonts.

### Iteration 2 — Bilingual Support (`mr`/`en`), IST Theme Engine & Multi-Plot Storage
- Added `js/i18n.js` with Marathi as default (`lang="mr"`) and full English parity across UI strings and `AppData` items.
- Built `js/theme.js` featuring high-contrast Pure White (`#FFFFFF`) and Pure Black (`#000000`) palettes plus automatic IST day/night switching.
- Implemented `js/storage.js` (`soybean_report_cards_v1`) so a single farmer can manage multiple plots or crop years, duplicate past seasons, and export/import full JSON backups (`soybean_crop_backup.json`).

### Iteration 3 — Production Revenue Calculator, Custom Rows & Pure-JS Export Suite
- Expanded the Expense Report Card into a complete **Annual Crop Income Report Card**:
  - Added the `production` object (`quintals × ratePerQuintal`) with automatic schema migration for existing `localStorage` and imported JSON records.
  - Added Benefit items (`Govt Subsidy`, `Crop Insurance Claim`) plus dynamic **Add Custom Expense** and **Add Custom Benefit** rows.
  - Added `N/A` (`naFlags`) toggles per row and real-time in-place DOM updates (`updateExpenseTotalsInPlace`) for `Total Expense (A)`, `Total Income & Benefit (B)`, and `Net Profit / Loss (B – A)`.
- Built `js/export.js` matching the green header banner aesthetic (`Matching Uploaded Screenshot`), adding:
  - A4 Print layout with Agri Officer & Farmer signature blocks and IST printout date.
  - Multi-page Canvas PNG exporter (`1240 × 1754` px).
  - Zero-dependency pure-JS **PDF 1.4** multi-page generator (`buildPdfBlobFromCanvases`) with selectable `Expense Only` vs `Full Report Card` scopes.

### Iteration 4 — Welcome Screen, Collapsible Sidebar & UX Polish
- Added a dedicated minimalistic **Welcome Landing Screen** (`#welcome-screen`) with language/theme switchers, feature pills, and one-click entry/return (`#welcome-start-btn`, `#go-welcome-btn`).
- Added smooth **desktop sidebar collapse/expand** persisted via `soybean_sidebar_collapsed_v1`.
- Added a dedicated **Delete Registry Confirmation Modal** (`#confirm-modal`) to prevent accidental plot deletions.
- Refined `< 900px` and `< 700px` mobile layouts (stacked form grids, bottom navigation bar, safe-area padding, and mobile card-style schedule/expense rows).

---

## 4. Future Open-Source Roadmap

Ideas for future contributors who want to extend this project:

- [ ] **Progressive Web App (PWA)**: Add `manifest.json` and a Service Worker so farmers can install the app to their Android home screen and open it without any local file path.
- [ ] **Additional Crop Templates**: Abstract `js/data.js` into selectable crop profiles (e.g., Cotton, Tur/Pigeon Pea, Gram/Chana, Wheat) while keeping the same report card engine.
- [ ] **Per-Acre Normalization & Analytics**: Optional acre/hectare field to calculate cost-per-acre, yield-per-acre, and multi-season profit comparison charts.
- [ ] **CSV / Excel Export**: Export expense and schedule logs as `.csv` for FPOs (Farmer Producer Organizations) and agricultural researchers.
- [ ] **Additional Regional Languages**: Add Hindi (`hi`), Gujarati (`gu`), or Kannada (`kn`) translations in `js/i18n.js` and `js/data.js`.
- [ ] **Automated Browser Tests**: Add lightweight Playwright or unit tests for `AppExport.computeTotals`, `buildPdfBlobFromCanvases`, and `AppStorage` migrations.
