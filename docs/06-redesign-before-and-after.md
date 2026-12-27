# Before-and-After Redesign Case Study: De-Slopping Fuel Intelligence

## 1. Diagnosis of the Previous Design (Before)

Baseline captures (`docs/screenshots/before-hero-1280.png`, `before-desktop-1440.png`, `before-mobile-375.png`) exposed four structural issues that made the first build feel like a generated template:

1. **Single-page overload (2,828 words on one scrolling page):** Packing the hero, era scrubber, 9-year chart, period comparison, 10 briefings, calculator, mechanism rows, and FAQs onto one route created an exhausting vertical scroll.
2. **Low-energy dark + beige aesthetic:** Muted beige paper lacked the crisp confidence of modern consumer and financial products like Stripe or independent poster-led brands.
3. **Under-scaled hero hierarchy:** Competing descriptions and a cluttered top status ribbon diluted the first-screen focal point.
4. **Too many navigation items:** Six anchor links plus a status bar and theme toggle competed for attention in the header.

## 2. Final Multi-Page Redesign Decisions (After)

| Dimension | Before (Single-Page v1) | After (Multi-Page Redesign) |
| --- | --- | --- |
| **Architecture** | Monolithic single page (`#` anchors) | **5 clean routes** (`/`, `/history`, `/insights`, `/calculator`, `/about`) with SPA fallback (`public/_redirects`) |
| **Navigation** | 6 links + status bar + theme toggle | **Fuel Intelligence** mark + **3 links** (`Overview`, `Insights`, `About`) |
| **First Screen (`1280x800`)** | 68px thin serif + dense 5-row box | **147.2px Bricolage Grotesque 800** poster headline (*Fuel prices*) + sculptural dark charcoal **Malaysia Pump Totem** showing live MOF prices + one butter-gold primary CTA |
| **Colour Identity** | Dark olive + warm beige | **Vibrant Emerald Green** (`oklch(40% 0.098 158)`), **Butter Gold** (`oklch(84% 0.165 88)`), **Sculptural Charcoal Totem** (`oklch(17.5% 0.018 162)`), and **Stripe-crisp White** (`oklch(99% 0.003 140)`) on sub-pages |
| **Home Page Simplicity** | **2,828 visible words** | **245 visible words** (`2,107px` height): poster hero + 3-year trend preview + 3 clean route links to dedicated sub-pages |
| **Hallmark Audit** | `0 FAIL, 0 REFLEX, 0 WARN` | **`sloplint: clean. 0 FAIL, 0 REFLEX, 0 WARN across 13 file(s)`** |

## 3. Screenshots Captured

- **Before:** `docs/screenshots/before-hero-1280.png`, `before-desktop-1440.png`, `before-mobile-375.png`
- **After:** `docs/screenshots/after-hero-1280.png`, `after-desktop-1440.png`, `after-history-1440.png`, `after-insights-1440.png`, `after-tablet-768.png`, `after-mobile-375.png`

## 4. Verification Summary

- **Chrome (`1280x800`, `1440x900`, `768x1024`, `375x812`):** `0` console errors, `0` page errors, `0` horizontal overflow across all breakpoints; verified routing across `/`, `/history` (CSV download verified), `/insights`, `/calculator` (360 L BUDI95 split verified), and `/about`.
- **Microsoft Edge (`1440x900`):** Live OpenDOSM totem loaded, `0` horizontal overflow.
