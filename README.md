# Web3 Finance Dashboard

A full-stack React finance dashboard with a Web3 landing page aesthetic. Built with React + Vite + Tailwind CSS + Chart.js + HLS.js.

## Features

- **HLS Video Background** — streams from Mux using hls.js (Safari uses native HLS)
- **Hero Section** — fullscreen streaming video, 72% black overlay, pill buttons with glow streak, gradient-clipped heading, badge, CTA
- **Navbar** — logo wordmark, 4 nav links with chevron icons, "Join Waitlist" pill button
- **Summary Cards** — Total Balance, Income, Expenses, Savings Rate (live computed)
- **Charts** — Balance Trend (line) + Spending by Category (bar) via Chart.js
- **Insights** — Top spending category, monthly comparison, average expense
- **Transactions** — Search, filter by type, sort (newest/highest/lowest)
- **Role-based UI** — Viewer (read-only) vs Admin (add + delete transactions)
- **Persistence** — localStorage saves transactions and role across sessions

## Setup

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Video Stream

The background uses an HLS stream (`.m3u8`) from Mux:
```
https://stream.mux.com/BuGGTsiXq1T00WUb8qfURrHkTCbhrkfFLSv4uAOZzdhw.m3u8
```

- **Chrome/Firefox/Edge**: Loaded via hls.js (dynamically injected from CDN)
- **Safari**: Uses native HLS support via `<video src="...m3u8">`

## Project Structure

```
src/
  components/
    VideoBackground.jsx  # HLS video bg with hls.js + native fallback
    Navbar.jsx           # Top navigation bar
    Hero.jsx             # Full hero section content
    SummaryCards.jsx     # 4 KPI cards
    Charts.jsx           # Line + Bar charts
    Insights.jsx         # 3 insight cards
    Transactions.jsx     # Table with search/filter/sort/add/delete
  App.jsx                # Root component, state management
  data.js                # Default transactions + categories
  index.css              # Global styles + Tailwind directives
  main.jsx               # React entry point
```

## Design Notes

- Font: General Sans (Fontshare)
- Color palette: pure black (#000) background, glass cards with backdrop-blur
- HLS stream: autoplay, muted, loop with 72% black overlay
- Pill buttons have a top glow streak via `::before` pseudo-element
- Hero heading uses CSS `background-clip: text` gradient
- All charts use dark-mode friendly colors with rgba fills
