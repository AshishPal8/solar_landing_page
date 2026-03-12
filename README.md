# ☀️ SolarVerse – Power the Future

A modern solar energy homepage built with **React + Vite + Tailwind CSS + Three.js**.

## Features

- 🎠 **Hero Slider** — 3 animated slides (Residential / Agricultural / Commercial) with floating stat cards
- 🌐 **Interactive 3D Explorer** — Three.js scene with full OrbitControls (rotate, zoom, pan). Switch between:
  - 🏠 Residential House with rooftop solar panels
  - 🌾 Agricultural ground-mount solar farm
  - 🏢 Commercial factory with massive panel array
- 📦 **Use Cases Section** — Tabbed content for each solar type
- ✅ **Why SolarVerse** — Feature grid + stats card
- 📣 **CTA + Footer** — Full responsive footer

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
# http://localhost:5173
```

## Build for Production

```bash
npm run build
npm run preview
```

## Stack

| Tool | Version |
|------|---------|
| React | ^18.3 |
| Vite | ^6.0 |
| Tailwind CSS | ^3.4 |
| Three.js | ^0.168 |
| Lucide React | ^0.462 |

## 3D Controls

| Action | Control |
|--------|---------|
| Rotate | Left-click drag |
| Zoom | Scroll wheel |
| Pan | Right-click drag |
| Reset | Click Reset button |

## Project Structure

```
src/
  components/
    Navbar.jsx         # Fixed top navigation
    Hero.jsx           # Auto-sliding hero with 3 scenes
    SolarExplorer.jsx  # Three.js 3D interactive viewer ← MAIN
    UseCases.jsx       # Tabbed use cases section
    WhyUs.jsx          # Features + stats grid
    CTAFooter.jsx      # CTA banner + full footer
  App.jsx              # Main layout
  index.css            # Tailwind + custom styles
  main.jsx             # Entry point
```
