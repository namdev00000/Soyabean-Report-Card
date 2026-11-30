# Soybean Annual Crop Income Report Card
**सोयाबीन पीक वार्षिक उत्पन्न रिपोर्ट कार्ड (Kharif Season: June – October)**

A zero-dependency, offline-first web application designed for soybean farmers (with a focus on Maharashtra's Kharif cultivation practices) to track crop management milestones, field schedules, production expenses, harvest revenue, subsidies, climate/pest risks, and generate printable A4 report cards (Print, PNG, and multi-page PDF).

> **Bilingual (Marathi Default + English)** • **100% Offline & Private (`localStorage`)** • **Pure HTML / CSS / Vanilla JS**

---

## मराठी सारांश (Marathi Overview)

**सोयाबीन पीक वार्षिक उत्पन्न रिपोर्ट कार्ड** हे विशेषतः महाराष्ट्रातील सोयाबीन उत्पादक शेतकऱ्यांसाठी तयार केलेले मोफत आणि ऑफलाइन चालणारे वेब अ‍ॅप आहे. यात पेरणीपूर्व मशागतीपासून ते काढणी, मळणी, खर्च, एकूण उत्पादन (क्विंटल × दर), शासकीय अनुदान, पीक विमा भरपाई आणि निव्वळ नफा/तोटा (B – A) यांचा संपूर्ण हिशोब ठेवता येतो. सर्व डेटा तुमच्याच डिव्हाइसवर सुरक्षित राहतो आणि एका क्लिकवर **Print, PNG किंवा PDF** स्वरूपात रिपोर्ट कार्ड डाउनलोड करता येते.

---

## Features

### 1. Welcome Landing & Bilingual Interface (`mr` / `en`)
- Clean landing screen introducing all 4 core workflows with instant language switching (**मराठी** default / **EN**) and theme controls.
- Full bilingual dictionary (`js/i18n.js`) translating UI labels, crop stages, schedule tasks, expense particulars, risk guides, toast messages, and exported reports.

### 2. Five Core Farm Management Modules
1. **Farmer & Farm Details (`view-farmer`)**
   - Captures Season/Plot Name, Crop Year, Farmer Name, Mobile Number, Sowing Date, Village, Post Office, Taluka, District, and Farm Address/Land Details (Gat No., area, soil type).
   - Quick-jump actions to Checklist and Expense modules.
2. **Soybean Management Checklist (`view-checklist`)**
   - **32 practices organized across 9 lifecycle stages**:
     1. Pre-Sowing Planning & Tillage
     2. Seed Selection & Seed Treatment (Fungicide, Rhizobium + PSB, Insecticide)
     3. Sowing Technology (Optimal Moisture, BBF / Ridge-Furrow, 3–4 cm Depth, Spacing)
     4. Fertilizer & Nutrient Management
     5. Weed Control & Interculture
     6. Pest & Disease Control
     7. Water Management & Moisture Conservation
     8. Harvesting, Threshing (300–400 RPM) & Storage (10–12% Moisture)
     9. Government Records & Accounts (PMFBY Crop Insurance, E-Peek Pahani, 72-Hour Calamity Intimation)
   - Highlights yield-critical actions with **⭐ Important Action** badges, stage-level progress bars, overall completion stats, and filter chips (`All`, `Pending Only`, `Important Only`).
3. **Crop Schedule & Action Log (`view-schedule`)**
   - **10 chronological Kharif stages** from Sowing (Day 0) to Threshing (Day 98).
   - **One-click Planned Date Auto-Fill**: automatically calculates planned calendar dates (`addDaysToISO`) from the farmer's Sowing Date using stage day offsets (`0, 1, 22, 23, 27, 32, 40, 60, 95, 98`), while letting farmers record Actual Action Dates and completion status.
4. **Kharif Expense & Income Report Card (`view-expense`)**
   - **17 preset expense categories** (tillage, seeds, fertilizers, sowing, weeding, hoeing, 3 sprays, harvesting, tarpaulin, rope, threshing, twine/bags, farm-to-home transport, home-to-mandi transport, crop insurance premium) + unlimited **custom expense** rows.
   - **Income & Benefit tracking**: 2 preset benefit items (Govt Subsidy, Crop Insurance Claim/Compensation), an interactive **Crop Production & Sale Income** calculator (`Quintals × ₹/Quintal`), and unlimited **custom benefit** rows.
   - **N/A (`लागू नाही`) toggles** on every row so zero-expense or non-applicable items are cleanly excluded from totals and rendered as `N/A (—)` on reports.
   - Real-time calculation of **Total Expense (`A`)**, **Total Income & Benefit (`B`)**, and **Net Profit / Loss (`B – A`)** with live sidebar summary updates.
   - **Receipt Proof Checklist** (5 document types) and **Season Experience & Reflections** notes area.
5. **Situation-Based Risk & Immediate Action Guide (`view-risk`)**
   - **5 field-ready risk cards** covering:
     1. 15–20 Day Dry Spell (Yellow Mosaic Virus / Whitefly / Flower Drop)
     2. Heavy Rain & Waterlogging (Root Hypoxia / Root Rot / 72-hr Insurance Intimation)
     3. Leaf-Eating & Stem Pests (Girdle Beetle / Stem Fly / Caterpillars)
     4. Return Rain at Harvesting (Vivipary Sprouting & Mold)
     5. High Post-Harvest Moisture (>12%) & Falling Market Prices
   - Each card lists symptom tags, possible risk callouts, checkable immediate actions, plus a regional crop-loss cause poll (`drought` vs `harvest_rain`).

### 3. Multi-Season / Multi-Plot Management & JSON Backup
- Create, switch, duplicate, and safely delete (with confirmation dialog) multiple season or plot registries inside a single browser.
- Export all registries to `soybean_crop_backup.json` and restore from JSON files anytime.

### 4. Offline Print, PNG & Multi-Page PDF Exporter
- **Two export scopes**:
  - `Expense Report Card Only`: Banner, farmer details strip, itemized Expense/Income/Net table, Agri Officer & Farmer signature lines with IST print date, tip box, receipt checklist, and season notes.
  - `Full Report Card`: Appends the 10-stage Schedule Action Log and the complete 9-stage Management Checklist.
- **Three export formats** (100% client-side):
  - **Print (`window.print()`)**: Ink-friendly pure-white A4 portrait layout (`css/print.css`).
  - **PNG Download**: Crisp `1240 × 1754` px (A4 @ 150 DPI) canvas render (stacks multiple pages vertically when needed).
  - **PDF Download**: Pure-JavaScript **PDF 1.4** binary generator (`js/export.js`) embedding JPEG-compressed canvas pages at A4 dimensions (`595.28 × 841.89` pt) with zero external PDF libraries.

### 5. Adaptive Themes (IST Auto-Switch) & Responsive UI
- **System (IST)** theme automatically switches between **Pure White Light (`#FFFFFF`)** during 6:00 AM – 5:59 PM IST and **Pure Black Dark (`#000000`)** during 6:00 PM – 5:59 AM IST (polled every 30 seconds), with manual Light/Dark overrides.
- **Desktop & Mobile Ready**: Collapsible desktop sidebar (`< 900px` switches to fixed mobile bottom navigation; `< 700px` transforms dense tables into mobile-friendly cards).

---

## Technical Specifications

| Specification | Details |
| :--- | :--- |
| **Architecture** | Static multi-module client-side web app (No build step, no bundler, no framework) |
| **Core Stack** | HTML5, CSS3 (Custom Properties + Grid/Flexbox + `@media print`), ES5/ES6 Vanilla JavaScript (IIFE namespace modules) |
| **External Dependencies** | **Zero** runtime or build dependencies (all SVG icons, i18n strings, crop data, and PDF encoder are bundled locally) |
| **Supported Languages** | Marathi (`mr`, default) and English (`en`) |
| **Persistence** | Browser `localStorage` (`soybean_report_cards_v1`, `soybean_lang_v1`, `soybean_theme_pref_v1`, `soybean_sidebar_collapsed_v1`) + portable JSON backup |
| **PDF Engine** | Custom pure-JS PDF 1.4 binary writer (`TextEncoder` + `HTMLCanvasElement.toDataURL("image/jpeg", 0.92)`) |
| **Canvas Resolution** | `1240 × 1754` px per page (A4 @ 150 DPI), mapped to `595.28 × 841.89` pt |
| **Print Layout** | A4 Portrait, `10mm` page margins, forced color-adjust for banners and Net Profit/Loss rows |
| **Fonts** | `"Noto Sans Devanagari", "Nirmala UI", "Kohinoor Devanagari", "Segoe UI", system-ui, sans-serif` |

### Project File Structure

```text
Soyabean crop report card/
├── index.html             # Welcome screen, app shell, view panels, modals & print container
├── css/
│   ├── tokens.css         # Design tokens for Pure White Light & Pure Black Dark themes
│   ├── layout.css         # Sticky top bar, collapsible sidebar, mobile bottom nav & grids
│   ├── components.css     # Welcome hero, cards, inputs, checklists, tables, modals & toasts
│   └── print.css          # A4 ink-friendly @media print styles
└── js/
    ├── icons.js           # Inline SVG icon registry (AppIcons) for 100% offline rendering
    ├── i18n.js            # Marathi/English dictionary and interpolation helpers (AppI18n)
    ├── data.js            # Structured Kharif soybean checklist, schedule, expenses & risk data (AppData)
    ├── theme.js           # Light / Dark / IST clock-based System theme engine (AppTheme)
    ├── storage.js         # Multi-season/plot localStorage persistence layer (AppStorage)
    ├── export.js          # Financial totals, HTML print builder, Canvas renderer & PDF 1.4 writer (AppExport)
    └── app.js             # Reactive UI renderer, event delegation & modal controllers
```

---

## How It Works

1. **Initialization (`js/app.js` → `init()`)**:
   - Restores language preference (`AppI18n`), starts the 30-second IST theme clock (`AppTheme.startClock`), and loads saved farm records from `localStorage` (`AppStorage.loadStore()`), creating a default `"खरीप हंगाम • मुख्य शेत"` registry on first launch.
2. **State & Reactive Persistence**:
   - Every user edit—typing farmer details, toggling checklist items, entering expense amounts, toggling `N/A`, or adding custom rows—is captured via delegated DOM listeners on `#main-content`, immediately updates the active record in memory, persists the full store to `localStorage`, and refreshes the sidebar's live **Checklist Progress**, **Total Expense (A)**, **Total Income & Benefit (B)**, and **Net Profit/Loss (B – A)**.
3. **Sowing-Date Driven Scheduling**:
   - Entering a `sowingDate` (either in Farmer Details or the Schedule toolbar) runs `addDaysToISO(sowingDate, task.offsetDays)` across all 10 `SCHEDULE_TASKS` to populate target dates automatically.
4. **Financial Computation (`AppExport.computeTotals`)**:
   - Sums all active (non-`N/A`) preset and custom expenses into `totalA`.
   - Calculates `cropSaleValue = Math.round(quintals * ratePerQuintal * 100) / 100` (unless marked `N/A`), adds active preset and custom benefits to produce `totalB`, and computes `net = totalB - totalA`.
5. **Client-Side Export Pipeline (`AppExport`)**:
   - **Print**: Injects formatted semantic HTML into `#print-area` and invokes `window.print()`.
   - **PNG / PDF**: Draws each report card page onto an offscreen `1240 × 1754` HTML5 Canvas using `Path2D` for banner silhouettes and Devanagari-safe system fonts, then exports either a merged PNG (`canvas.toBlob`) or constructs a valid `%PDF-1.4` byte stream with `xref` table and `/DCTDecode` JPEG image objects.

---

## Quick Start

Because the app has **no build step or external dependencies**, you can run it in seconds:

### Option 1: Open Locally
1. Clone or download this repository:
   ```bash
   git clone https://github.com/<your-username>/soybean-crop-report-card.git
   cd soybean-crop-report-card
   ```
2. Open `index.html` directly in any modern browser (Chrome, Edge, Firefox, Safari).

### Option 2: Run with a Local Static Server
```bash
# Using Python 3
python -m http.server 8080

# Or using Node.js
npx serve .
```
Then visit `http://localhost:8080`.

### Option 3: Deploy on GitHub Pages
1. Push the repository to GitHub.
2. Go to **Settings → Pages**.
3. Set Source to **Deploy from a branch**, select your main branch and `/ (root)` folder, and click **Save**.

---

## Contributing

Contributions from developers, agronomists, and Marathi/regional translators are welcome!

1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/your-improvement`).
3. Keep changes dependency-free and offline-compatible so any farmer can run the app without internet access after loading.
4. Test both **Marathi (`mr`)** and **English (`en`)** views, **Light/Dark** themes, mobile responsiveness, and **Print/PNG/PDF** exports.
5. Open a Pull Request describing your changes clearly.

---

## Author & License

- **Author**: Namdev Tokale with the help of Google Antigravity and Gemini 4 hydrogen high.
- **License**: Released under the **MIT License** — free to use, modify, and distribute for personal, educational, and agricultural community projects.
