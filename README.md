# Velora Skin Lab

> Clinical skincare, calmly explained.

A complete skincare storefront with a guided routine quiz, ingredient transparency, bundle building and a working basket — ready for a buyer to rebrand in an afternoon.

![Status](https://img.shields.io/badge/status-complete-brightgreen) ![Stack](https://img.shields.io/badge/stack-TypeScript%20%2B%20Vite-blue) ![Responsive](https://img.shields.io/badge/responsive-mobile%20%2B%20desktop-purple)

## What is inside

- **Animated hero** with ambient gradient motion and a scrolling marquee
- **Searchable catalogue** — category filters, live search, price sorting, detail panel
- **Working basket** — quantities, bundle discount (10% from 3 items), order summary form
- **Routine cost planner** — interactive sliders with instant results
- **Packages** with monthly/annual pricing toggle
- **FAQ accordion**, validated **enquiry/booking form** with confirmation reference
- Fully **responsive**, keyboard-friendly, respects `prefers-reduced-motion`

## Run it

```bash
npm install
npm run dev      # local development
npm run build    # production build (type-checks first)
npm run preview  # preview the production build
```

## Rebrand it in minutes (for buyers)

Everything a buyer needs to change lives in **`src/data.ts`**:

1. `brand` — name, suffix, tagline, city, email, phone, currency, hero text
2. `items` — catalogue names, categories, prices and descriptions
3. `features`, `packages`, `faqs` — marketing copy and pricing
4. Colours — CSS variables at the top of `src/style.css`

No layout code needs to change. Swap the data, rebuild, and the site is yours.

## Tech stack

TypeScript · Vite · Modern CSS (custom properties, color-mix, backdrop blur) · Zero runtime dependencies

## Notes

Velora is an original demonstration brand created for portfolio purposes. Prices and contact details are placeholders for the buyer to replace. No real orders, bookings or payments are processed by this front end; connect your preferred payment/CRM provider at the clearly marked form handlers in `src/main.ts`.
