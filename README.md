# Korea Cheat Sheet

Practical, price-checked Korea travel guides for visitors who would rather know the number than ask the hotel desk.

**Live site:** https://phappyj.github.io/Korea_cheat_sheet/

## What is here

| Page | What it answers |
| --- | --- |
| `index.html` | Incheon → Seoul fare and time finder, plus the guide index |
| `guides/incheon-airport-to-seoul-2026.html` | Express train vs all-stop vs limousine vs taxi, including the last connections of the night |
| `guides/climate-card-vs-tmoney-vs-wowpass.html` | Seoul transit cards, with break-even rides per day |
| `guides/korea-esim-sim-guide.html` | eSIM vs SIM vs pocket Wi-Fi, daily caps and Korean phone numbers |
| `guides/olive-young-tax-refund-guide.html` | Immediate tax refund rules, ceilings and the airport fallback |
| `guides/seoul-3-day-itinerary-without-tourist-traps.html` | Three nights in Seoul, routed around opening hours and transit |

## How it is built

Static HTML, one stylesheet, one small vanilla-JS widget. No build step, no framework, no external fonts. A single Google Analytics 4 tag (`G-F9D050JHYL`) counts page views; the privacy policy describes it. Deployed by GitHub Pages from the `main` branch root.

```
assets/css/styles.css      design system (paper / ink / coral, mobile first)
assets/js/fare-finder.js   airport fare and time comparison data and rendering
```

## Editorial rules

- Every price comes from the operator's own published tariff, and each guide carries the date it was last verified.
- Estimates (taxi ranges, door-to-door times) are presented as ranges, never as exact fares.
- No paid placement, no undisclosed affiliate links, no personal contact details anywhere in the pages.
