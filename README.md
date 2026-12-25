<div align="center">

<img src="./public/ezgif-1-jpg/ezgif-frame-001.jpg" alt="OceanNav — Maritime Intelligence Platform Hero" width="100%" style="border-radius: 12px;" />

# ⚓ OceanNav — Maritime Intelligence Platform

**Cinematic frame-by-frame scroll storytelling for global shipping, live AIS telemetry, and ocean trade intelligence.**

<p>
  <a href="https://ship-website.netlify.app/" target="_blank">
    <img src="https://img.shields.io/badge/Live_Demo-ship--website.netlify.app-00C7B7?style=for-the-badge&logo=netlify&logoColor=white" alt="Live Demo on Netlify" />
  </a>
</p>

<p>
  <img src="https://img.shields.io/badge/Next.js-16.2-040911?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 16.2" />
  <img src="https://img.shields.io/badge/React-19.2-07101d?style=for-the-badge&logo=react&logoColor=38bdf8" alt="React 19.2" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-07101d?style=for-the-badge&logo=tailwindcss&logoColor=38bdf8" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/GSAP-3.15-040911?style=for-the-badge&logo=greensock&logoColor=34d399" alt="GSAP 3.15" />
  <img src="https://img.shields.io/badge/Lenis-Smooth_Scroll-07101d?style=for-the-badge&logoColor=e8724a" alt="Lenis Smooth Scroll" />
</p>

[**Live Demo ↗**](https://ship-website.netlify.app/) • [Features](#-key-features) • [Architecture](#-architecture-diagram) • [Scroll Engine](#-scroll-animation-pipeline) • [Structure](#-project-structure) • [Getting Started](#-getting-started)

</div>

---

## ✨ Overview

**OceanNav** is a modern maritime intelligence showcase built with **Next.js 16**, **Tailwind CSS v4**, **GSAP ScrollTrigger**, and **Lenis**. It pairs two pinned, high-DPI image-sequence canvas animations with crisp editorial typography, custom monoline SVG iconography, interactive fleet exploration, and an animated global traffic map.

<img src="./public/ezgif-2-jpg/ezgif-frame-001.jpg" alt="MSC VANESSA bow frame sequence preview" width="100%" style="border-radius: 10px;" />

---

## 🚀 Key Features

| Area | Highlights |
| :--- | :--- |
| **Pinned Canvas Storytelling** | Two scroll-scrubbed sequences (`46` aerial RoRo frames + `18` container-ship bow frames) rendered on HiDPI `<canvas>` with immediate first-frame paint, resilient `onerror` fallbacks, and live progress rails. |
| **Synchronized Scroll Engine** | Lenis virtual scrolling is coupled directly to `gsap.ticker` and `ScrollTrigger.update` with `prefers-reduced-motion` awareness and zero wheel-hijacking. |
| **Floating Glass Header** | Compact floating glass navbar with active-section tracking, smooth Lenis navigation, responsive mobile drawer, and an interactive **Request Access** modal. |
| **Interactive Fleet Explorer** | Tabbed classification dossier covering 6 vessel classes (`ULCV`, `VLCC`, `CAPE`, `QFLEX`, `PCTC`, `OCRV`) with technical specs and capacity profiles. |
| **Global AIS Traffic Map** | Equirectangular SVG world map featuring accurate port coordinates, route-lane filters, animated shipping arcs, pulsing markers, a live UTC clock, and a vessel inspector sidebar. |
| **Metrics, History & FAQ** | GSAP-eased KPI counters, fleet utilization bars, a scroll-scrubbed maritime evolution spine timeline, and an accessible CSS-grid accordion FAQ. |
| **Custom Maritime Icon Set** | Unified monoline SVG iconography in `src/components/Icons.tsx` — zero OS emoji inconsistencies across platforms. |

---

## 🧭 User Journey Across Sections

```mermaid
flowchart LR
    A["01 · Overview\n(46-Frame Canvas Hero)"] --> B["02 · Operations\n(Field Carousel & Pillars)"]
    B --> C["03 · Fleet Pass\n(18-Frame Bow Canvas)"]
    C --> D["04 · Ocean Economy\n(Lifecycle, IMO & Routes)"]
    D --> E["05 · Fleet Explorer\n(6-Class Dossier)"]
    E --> F["06 · Live Map\n(Interactive AIS SVG)"]
    F --> G["07 · Benchmarks\n(KPIs & Utilization)"]
    G --> H["08 · History\n(Scrubbed Timeline)"]
    H --> I["09 · FAQ & Footer\n(Accordion & Status)"]
```

---

## 🏗 Architecture Diagram

```mermaid
flowchart TB
    subgraph Layout["Root Layout (src/app/layout.jsx)"]
        Fonts["next/font/google\nInter · Space Grotesk · JetBrains Mono"]
        Smooth["SmoothScroll.tsx\n(Lenis + gsap.ticker)"]
        Progress["ScrollProgressBar.tsx\n(GPU scaleX bar)"]
        Nav["Navbar.tsx\n(Floating Glass Header + Modal)"]
        Footer["Footer.tsx\n(Section Anchors & Live Status)"]
        Top["ScrollToTop.tsx"]
    end

    subgraph Page["Home Page (src/app/page.jsx)"]
        SSR["Static Import\nFirstSection · FourthSection"]
        CSR["Dynamic ssr: false\nScrollAnimation · ThirdSection · VesselSection\nLiveMapSection · StatsSection · TimelineSection · FaqSection"]
    end

    subgraph Assets["Public Assets (public/)"]
        Seq1["ezgif-1-jpg/\n46 Hero Frames"]
        Seq2["ezgif-2-jpg/\n18 Fleet Frames"]
        Photos["images/\n2 High-Res Vessel Photos"]
    end

    Icons["Icons.tsx\nMonoline Maritime SVGs"]

    Layout --> Page
    Smooth -. "ScrollTrigger.update" .-> CSR
    Seq1 --> CSR
    Seq2 --> CSR
    Photos --> SSR
    Icons --> Nav
    Icons --> Footer
    Icons --> SSR
    Icons --> CSR
```

---

## 🎞 Scroll Animation Pipeline

```mermaid
sequenceDiagram
    actor User
    participant Lenis as Lenis Smooth Scroll
    participant Ticker as GSAP Ticker
    participant ST as ScrollTrigger (pin + scrub)
    participant Canvas as HiDPI Canvas Renderer
    participant HUD as Story Beats & Rail

    User->>Lenis: Wheel / Touch / Scroll
    Ticker->>Lenis: lenis.raf(time * 1000)
    Lenis->>ST: Emit scroll progress (0.0 → 1.0)
    ST->>Canvas: Map progress to frame index
    Canvas->>Canvas: ctx.drawImage() with DPR cover-fit
    ST->>HUD: Update story beat opacity, Y-offset & rail scaleY
```

---

## 🎨 Design System

| Token | Value | Role |
| :--- | :--- | :--- |
| **Abyss Base** | `#040911` | Primary deep-ocean canvas background |
| **Elevated Surface** | `#060d18` / `#07101d` | Alternating section depth & glass panels |
| **Maritime Cyan** | `#38bdf8` / `#7dd3fc` | Primary highlights, active states & telemetry |
| **Signal Coral** | `#e8724a` | Secondary accent echoing bulbous-bow steel |
| **Signal Amber** | `#f59e0b` | Corridor & energy-class visual indicator |
| **Display Font** | `Space Grotesk` | Architectural headlines & section titles |
| **Body Font** | `Inter` | Clean readable editorial copy |
| **Mono Font** | `JetBrains Mono` | Coordinates, UTC clock, specs & labels |

---

## 📂 Project Structure

```text
Ship-Website/
├── public/
│   ├── ezgif-1-jpg/          # 46-frame aerial RoRo hero sequence
│   ├── ezgif-2-jpg/          # 18-frame container-ship bow sequence
│   └── images/               # High-resolution field photography
├── src/
│   ├── app/
│   │   ├── globals.css       # Tailwind v4 theme tokens, surfaces & animations
│   │   ├── layout.jsx        # Root layout, Google Fonts & global chrome
│   │   └── page.jsx          # Section orchestration (dynamic ssr: false where needed)
│   ├── components/
│   │   ├── ScrollAnimation/  # 46-frame hero pinned canvas + CSS Module
│   │   ├── Footer.tsx        # Anchored footer & S-AIS status indicator
│   │   ├── Icons.tsx         # Custom monoline maritime SVG icon library
│   │   ├── Navbar.tsx        # Floating glass header & Request Access modal
│   │   ├── ScrollProgressBar.tsx
│   │   ├── ScrollToTop.tsx
│   │   └── SmoothScroll.tsx  # Lenis ↔ GSAP ScrollTrigger bridge
│   └── sections/
│       ├── First-Section/    # Operations split & photo carousel
│       ├── Third-Section/    # 18-frame MSC VANESSA bow pinned canvas
│       ├── Fourth-Section/   # Port lifecycle, IMO governance & trade corridors table
│       ├── Vessel-Section/   # Interactive 6-class vessel dossier
│       ├── LiveMap-Section/  # Equirectangular SVG world map & vessel inspector
│       ├── Stats-Section/    # Eased KPI counters & fleet utilization bars
│       ├── Timeline-Section/ # Scroll-scrubbed maritime evolution timeline
│       └── Faq-Section/      # Sticky-header accessible accordion
├── next.config.js
├── package.json
└── tsconfig.json
```

---

## ⚡ Getting Started

### Prerequisites

- **Node.js** 18.18+ (20+ recommended)
- **npm** 9+

### Installation & Local Run

```bash
# 1. Clone the repository
git clone https://github.com/Mahesh-4017/Ship-Website.git
cd Ship-Website

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

```bash
npm run dev     # Start local Next.js dev server
npm run lint    # Run ESLint checks
npm run build   # Compile & prerender production bundle
npm run start   # Serve the production build locally
```

---

## 🛠 Tech Stack

- **Framework**: [Next.js 16.2.6](https://nextjs.org/) (App Router, Turbopack)
- **UI**: [React 19.2.4](https://react.dev/) & [Tailwind CSS v4](https://tailwindcss.com/)
- **Animation**: [GSAP 3.15](https://gsap.com/) (`ScrollTrigger`) & [Lenis 1.3](https://lenis.darkroom.engineering/)
- **Typography**: `next/font/google` (`Inter`, `Space Grotesk`, `JetBrains Mono`)

---

## 📄 Notes

- Live vessel markers, MMSI numbers, and UTC console metrics on the traffic map are **illustrative sample telemetry** for visual demonstration.
- Fonts are automatically self-hosted by `next/font/google` during `npm run build` (requires internet access on first build).

---

<div align="center">

Built with precision for **OceanNav** · [Live Demo](https://ship-website.netlify.app/) · [Mahesh-4017/Ship-Website](https://github.com/Mahesh-4017/Ship-Website)

</div>
