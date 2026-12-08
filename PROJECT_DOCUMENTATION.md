# 📦 KBRC VR-360 — Complete Project Documentation

> A personal reference guide explaining **everything** about this project — what it is, the technology used, every folder, every file, and how they all connect. Whenever you forget something, read this file.

---

## Table of Contents

1. [What is this project? (The Big Picture)](#1-what-is-this-project-the-big-picture)
2. [Technology Stack](#2-which-technology-stack-is-this)
3. [Folder Structure](#3-how-the-folders-are-organized)
4. [How Everything Connects](#4-how-everything-connects-the-flow)
5. [Configuration & Root Files](#5-configuration--root-files)
6. [Entry Point & Root App](#6-entry-point--root-app)
7. [The Pages](#7-the-pages-srcpages)
8. [The Components](#8-components-srccomponents)
9. [The Data (Content Layer)](#9-data-srcdata--the-content)
10. [Types, Hooks, Lib](#10-types-hooks-lib)
11. [Public Assets](#11-public-assets-public)
12. [Summary — The Mental Model](#12-summary--the-mental-model)
13. [Known Issues / Things To Fix](#13-known-issues--things-to-fix)

---

## 1. What is this project? (The Big Picture)

This is a **web-based Virtual Reality (VR) real estate tour application**. It's an interactive website that lets people explore a real estate development virtually — from a bird's-eye map of a city, down into individual streets, and finally into 360° panoramic "walk-through" views of apartment interiors (living rooms, bedrooms, kitchens, bathrooms, etc.).

Think of it like **Google Street View + a real estate brochure**, built for a property developer to showcase their buildings online.

### The name
- **Package name (internal):** `vr-360` (from `package.json`)
- **Brand / Display name:** **"KBRC VR-360"** (from `index.html` title and the loading screen). It advertises itself as *"KBRC Virtual Center – a 3D metaverse experience to interact with services, advisors, and project spaces."*
- **Project folder:** It lives in `3PL Dynamics Internship / VR Project Code`, so this was built during an internship.

### The user's journey through the app
```
1. Loading Screen  →  "Start Exploring" button
2. Parent Map      →  Top-down city view. Click a marker → info popup → "Start virtual tour"
3. Town            →  Angled "perspective" city view with 3 clickable building zones
4. Street (3D)     →  360° panorama. Walk around streets & through apartment rooms
```

---

## 2. Which Technology Stack is this?

| Layer | Technology | What it does |
|-------|-----------|--------------|
| **Language** | **TypeScript** | JavaScript with types — catches errors before running |
| **UI Library** | **React 19** | Builds the interface out of reusable "components" |
| **Build Tool** | **Vite 7** | Runs the dev server & bundles the app for production (very fast) |
| **Routing** | **React Router 7** | Handles moving between pages (URLs like `/town`, `/street/3d/1`) |
| **Styling** | **Tailwind CSS 4** | Utility CSS classes (`flex`, `bg-black/40`) written directly in markup |
| **UI Components** | **shadcn/ui + Radix UI** | Pre-built accessible components (Button, Tooltip) |
| **Animation** | **Framer Motion** | Smooth animations (fades, slides, floating markers) |
| **360° Viewer** | **Pannellum** | The core VR engine — renders panorama images you can look around in |
| **Map Zoom/Pan** | **react-zoom-pan-pinch** | Lets you zoom and drag the city map |
| **Icons** | **Lucide React** | The icon set (arrows, plus/minus, furniture icons) |
| **Deployment** | **Vercel** | Where it's hosted online (`vercel.json`) |
| **Linting** | **ESLint** | Enforces code quality rules |

**In one sentence:** It's a **React + TypeScript + Vite** single-page web app, styled with **Tailwind**, animated with **Framer Motion**, and powered by **Pannellum** for the 360° VR panoramas.

---

## 3. How the folders are organized

```
VR Project Code/
├── index.html              ← The single HTML page everything loads into
├── package.json            ← Project name, scripts, and list of dependencies
├── vite.config.ts          ← Build tool config (sets up the "@" shortcut)
├── vercel.json             ← Hosting config (routes all URLs to index.html)
├── tsconfig*.json          ← TypeScript compiler settings
├── eslint.config.js        ← Code-quality rules
├── components.json         ← shadcn/ui component library settings
│
├── public/                 ← Static files served as-is (NOT processed by build)
│   └── assets/
│       ├── city/           ← Map images, street/room panoramas, logo
│       ├── animations/     ← Cloud PNGs for the floating cloud effect
│       └── marker-*.png    ← Map pin images
│
└── src/                    ← ALL the actual application code
    ├── main.tsx            ← Entry point — starts React
    ├── App.tsx             ← Defines the routes (the "map" of pages)
    ├── index.css           ← Global styles + theme colors
    ├── App.css             ← Leftover starter CSS (mostly unused)
    │
    ├── pages/              ← The 5 main screens
    ├── components/         ← Reusable UI pieces
    │   ├── ui/             ← Generic building blocks (button, tooltip, clouds)
    │   └── Map/            ← Map-specific pieces (Marker, Highlighter)
    ├── data/               ← The "content" — where scenes & hotspots are defined
    ├── types/              ← TypeScript type definitions
    ├── hooks/              ← Custom reusable logic (mobile detection)
    ├── lib/                ← Utility helper functions
    └── backup/             ← An old copy of a file (ignored by git)
```

---

## 4. How everything connects (the flow)

Here's the chain of how a browser turns into the running app:

```
index.html
   └─ loads → src/main.tsx
                 └─ renders → src/App.tsx  (sets up Router + Routes)
                                 ├─ "/"                  → pages/ParenMap.tsx
                                 ├─ "/town"              → pages/Town.tsx
                                 ├─ "/iyal-al-fursan/3d" → pages/IlyalAlFursanStreet.tsx
                                 └─ "/street/3d/:index"  → pages/Street1.tsx

Each page uses:
   • components/  (Header, Button, Clouds, SVGMaker, FacilityBadge)
   • data/        (scene definitions & hotspot coordinates)
   • hooks/       (useIsMobile)
   • lib/utils    (cn — for merging CSS classes)
```

---

## 5. Configuration & Root Files

### `index.html` — The single page
This is the *only* real HTML file. React injects everything into `<div id="root">`.
- Line 7: `<title>KBRC VR-360</title>` → the browser tab name.
- Line 10: `<div id="root">` → the empty box React fills.
- Line 11: `<script src="/src/main.tsx">` → loads your app.

### `package.json` — The project manifest
- `"name": "vr-360"`, `"type": "module"` → uses modern ES module imports.
- **Scripts:**
  - `dev` → `vite` → runs the local development server.
  - `build` → `tsc -b && vite build` → type-checks, then bundles for production.
  - `lint` → `eslint .` → checks code quality.
  - `preview` → previews the production build locally.
- **dependencies** = libraries needed to run (React, Pannellum, Framer Motion…).
- **devDependencies** = tools needed only while developing (TypeScript, ESLint, Vite…).

### `vite.config.ts` — Build config
- Registers the `react()` and `tailwindcss()` plugins.
- The important part: creates the alias `@` → the `src` folder. That's why the whole codebase can write `import ... from "@/components/..."` instead of long relative paths like `../../components/...`.

### `tsconfig.json` / `tsconfig.app.json` / `tsconfig.node.json` — TypeScript settings
- `tsconfig.json` is the root; it references the other two and re-declares the `@/*` path alias.
- `tsconfig.app.json` configures the **app code** (browser, React JSX, strict typing, DOM libraries).
- `tsconfig.node.json` configures the **tooling code** (just `vite.config.ts`, using Node types).
- Splitting them lets the browser code and the build-tool code have different rules.

### `vercel.json` — Hosting rewrite rule
- Redirects **every** URL to `/index.html`. This is essential for single-page apps: if a user visits `/town` directly, the server still serves the app, and React Router figures out which page to show. Without this, `/town` would give a 404.

### `eslint.config.js` — Code-quality rules
- Ignores the `dist` build folder.
- Applies recommended rules for JavaScript, TypeScript, React Hooks, and React Fast Refresh to all `.ts`/`.tsx` files.

### `components.json` — shadcn/ui config
- Tells the shadcn CLI how you like components generated: "new-york" style, `neutral` base color, `lucide` icons, and the folder aliases (`@/components`, `@/lib/utils`, etc.). It's config metadata, not runtime code.

### `.gitignore` — What git shouldn't track
- Ignores logs, `node_modules`, `dist`, editor files, and anything with `backup` in the name — which is why `src/backup/` exists on disk but isn't version-controlled.

---

## 6. Entry Point & Root App

### `src/main.tsx` — Where React boots up
```tsx
createRoot(document.getElementById('root')!).render(<App />)
```
- Grabs the `<div id="root">` from `index.html` and mounts your entire React app inside it.
- Imports `./index.css` so global styles load.
- Note: `<StrictMode>` is **commented out**. Likely disabled because StrictMode double-runs effects in development, which was interfering with the Pannellum viewer (it initializes/destroys a viewer in effects).

### `src/App.tsx` — The routing table
This is the "table of contents" for the whole site. It wraps everything in `<Router>` and defines 4 routes:

| URL | Component shown |
|-----|-----------------|
| `/` | `ParenMap` (top-down city map) |
| `/town` | `Town` (perspective city view) |
| `/iyal-al-fursan/3d` | `FursanStreet` (a specific 360° tour) |
| `/street/3d/:index` | `Street1` (360° tour; `:index` = 1, 2, or 3) |

The `:index` is a **URL parameter** — so `/street/3d/1`, `/street/3d/2`, `/street/3d/3` all load the same component but with different starting scenes.

### `src/index.css` — Global styles & theme
The most important stylesheet.
- Imports Tailwind + an animation add-on.
- `:root` block: defines **CSS variables** for the whole color theme. Key brand colors: `--primary: #b97241` (a terracotta/brown) and `--secondary: #b6a193` (beige). Most other colors use `oklch()` (a modern color format).
- `@theme inline` block: maps those CSS variables into Tailwind color names (so `bg-primary` works).
- `.dark` block: dark-mode versions of all colors.
- `@keyframes` and classes for the **floating cloud animation**.
- `.map-overlay` and `.highlight-group` styles — these make the clickable map regions glow yellow and show an orange dashed border on hover.

### `src/App.css`
Leftover CSS from the default Vite React starter template (spinning logo, etc.). It's **mostly unused dead code** — not imported anywhere important. Safe to ignore.

---

## 7. The Pages (`src/pages/`)

### `LoadingScreen.tsx` — Intro splash
- Shows animated rotating rings, the title **"KBRC VR-360"**, a tagline, and a fake progress bar.
- A `setInterval` increments progress by a random amount every 200ms until it hits 100%.
- When progress < 100 it shows "Loading…"; when it reaches 100 it shows a **"Start Exploring"** button that calls the `onEnter` prop passed down from `ParenMap`.
- **Takes a prop** `onEnter` — a function to run when the user clicks the button.

### `ParenMap.tsx` — The landing/home page (`/`)
The first real screen. It shows a **top-down city map** (`1-TOP VIEW.jpeg`) that you can zoom and pan.
- `enterred` state: controls whether the LoadingScreen is showing. `!enterred && <LoadingScreen onEnter={() => setEnterred(true)} />` means the loading screen shows until you click "Start Exploring."
- Sets zoom scales, with **different defaults for mobile** (mobile starts more zoomed in).
- `TransformWrapper`/`TransformComponent` (from react-zoom-pan-pinch): the zoom/pan container.
- Custom **zoom in/out buttons** using the `Button` component.
- An **SVG overlay** on top of the map. A clickable `<polygon>` region + an `<SvgMarker>` labeled "RR". Clicking it toggles the `modal` state.
- The **modal popup** ("Riverside Residences") slides in with a Framer Motion animation. Its button calls `navigate('/town')` → sends the user to the Town page.

### `Town.tsx` — The perspective city view (`/town`)
The largest page. Shows an angled 3D-render of the city (`2-PERSPECTIVE.jpeg`) with **3 clickable building zones**.
- Three separate modal states (`modal1`, `modal2`, `modal3`) — one per building.
- Three SVG `<g>` groups, each with polygons + a marker:
  - `PVS` → "Palm Vista Street" → modal1 → navigates to `/street/3d/1`
  - `AFB` → "Al Fursan Boulevard" → modal2 → navigates to `/street/3d/2`
  - `SCA` → "Skyline Crest Avenue" → modal3 → navigates to `/street/3d/3`
- Clicking one building closes the others (e.g. `setModal2(false); setModal3(false); setModal1(!modal1)`).
- Each modal shows a description + **FacilityBadge** icons (Foyer, Living Room, Kitchen, 2 Bedrooms, etc.) + a "Start the virtual tour" button.
- A **second, local `LoadingScreen`** is defined at the bottom of this file (a simpler one without the "Start" button, tied to `imageLoaded`).

### `Street1.tsx` — The main 360° VR tour (`/street/3d/:index`)
This is the **heart of the app** — the actual VR experience. It's a full apartment walk-through.
- Reads `:index` from the URL to decide which street to start on.
- Picks the starting scene — index `1`→"street 1", `2`→"street 2", `3`→"street 3".
- Checks if the browser supports **WebGL** (required for 3D rendering). If not, shows a "WebGL Not Supported" help screen.
- **Preloads all panorama images** so scene switching is instant. Tracks errors.
- **The core logic** — builds a Pannellum "multi-scene" config. It loops over every scene in `streetScenes1`, and for each one, maps its `hotspots` into clickable dots. Clicking a hotspot calls `pannellumViewer.current.loadScene(spot.target)` → moves you to the next room. Enables the VR headset button (`showVRCtrl: true`).
- Thumbnail clicks also switch scenes.
- Renders a **thumbnail strip** at the bottom so you can jump between rooms.
- Injects custom CSS for the pulsing hotspot dots and repositions Pannellum's default controls.

### `IlyalAlFursanStreet.tsx` — A second, standalone VR tour (`/iyal-al-fursan/3d`)
Very similar to `Street1.tsx` but for a *different* property ("Iyal Al Fursan"). Key difference: it uses a **single-scene approach** (destroys and recreates the viewer each time the scene changes) rather than the multi-scene approach. It uses the `ilyalAlFursanScenes` data. It's essentially an **earlier/alternative version** of the same viewer pattern.

> ⚠️ Note: its "Back" button navigates to `/iyal-al-fursan` — a route that **doesn't exist** in `App.tsx`. So that back button is currently broken.

---

## 8. Components (`src/components/`)

### `header.tsx`
The top bar shown on most pages. Shows the KBRC logo (top-right) and, optionally, a "Back" button (top-left) that calls `navigate(-1)` (go back one page). Prop `showBackButton` defaults to `true`; `ParenMap` passes `false` to hide it.

### `SVGMaker.tsx` (exports `SvgMarker`)
An animated **map pin** rendered inside SVG. Takes `x`, `y`, and a `label`. Uses `<foreignObject>` to embed HTML/Framer-Motion inside SVG. It floats up-and-down and has a pulsing glow ring. The circular pin shows the label text (e.g. "RR", "PVS").

### `resources-badge.tsx` (exports `FacilityBadge`)
A tiny pill showing an icon + text, e.g. 🛏️ "2 Bedrooms". Used in the Town modals to list apartment features. Takes a Lucide `icon` and `text`.

### `ui/button.tsx`
A **shadcn/ui Button**. Uses `class-variance-authority` (cva) to define variants (`default`, `destructive`, `outline`, `secondary`, `ghost`, `link`) and sizes (`sm`, `lg`, `icon`, etc.). The `asChild` prop lets it render as a different element via Radix `Slot`. This is the standard button used everywhere.

### `ui/tooltip.tsx`
Wraps Radix UI's Tooltip primitives into styled `Tooltip`, `TooltipTrigger`, `TooltipContent`, `TooltipProvider` components (hover-to-show text bubbles).

### `ui/reusable-tooltip.tsx`
A convenience wrapper around the tooltip above so you can just write `<ReusableTooltip msg="...">...</ReusableTooltip>` in one line.

### `ui/Clouds.tsx`
Renders 8 cloud PNGs (top + bottom rows) that float across the screen using the `cloud-move-right` CSS animation. Purely decorative atmosphere on the map pages. `pointer-events-none` so it doesn't block clicks.

### `Map/Marker.tsx`
An **alternative** map marker with a built-in tooltip and modal popup. It has a `direct` prop: if `true`, clicking navigates immediately; if `false`, it opens a description modal first. **Currently appears unused** by the active pages (they use `SvgMarker` instead) — likely from an earlier design. It also defines the `MarkerProps` interface that `data/map-locations.ts` imports.

### `Map/Highlighter.tsx`
Another **unused** helper component — renders arbitrary `content` and an optional modal. Leftover from earlier experimentation.

---

## 9. Data (`src/data/`) — The "content"

This is where the tour's actual structure lives. **Adding rooms or changing hotspot positions happens here, not in the page code** — this is the clean separation that makes the app maintainable.

### `scenes.ts` — The core type + a sample tour
- Defines the **`Scene` interface**: every scene has an `image`, optional `thumbnail`, and a list of `hotspots` (each with `pitch`, `yaw`, `target` scene, and `text` label). `pitch`/`yaw` are the up/down and left/right angles where the clickable dot appears in the 360° sphere.
- Also exports a small sample `scenes` object (livingArea → diningArea → bath). Appears to be an early demo, largely superseded by the two data files below.

### `streets-data.ts` — The main apartment tour data
Defines `streetScenes1` — **12 connected scenes**: 3 street views + foyer, living, dining, kitchen, drawing room, 2 bedrooms, 2 bathrooms. Each scene points to a compressed `.jpg` panorama and a `.webp` thumbnail (in `public/assets/city/`), and lists hotspots linking rooms together (e.g. foyer → living room, living → dining, drawing → bedrooms). This is the data `Street1.tsx` uses.

### `ilyal-al-fursan.ts` — The second tour's data
Defines `ilyalAlFursanScenes` — 6 scenes (exterior, gate, lounge, corridor, tv-lounge, kitchen) pointing to images in `public/assets/iyal-al-fursan-1/`. Used by `IlyalAlFursanStreet.tsx`.

> ⚠️ Note: those image files (`/assets/iyal-al-fursan-1/*.webp`) are **not present** in the `public/assets/` folder — so this tour would currently fail to load its images.

### `map-locations.ts`
Exports arrays of marker data (`parentMapLocations`, `iyalAlFursanLocations`) using the `MarkerProps` type. These pair with the unused `Map/Marker` component — so this is **also currently unused** by the live pages (which hardcode markers directly in the SVG). Leftover from an earlier map design.

---

## 10. Types, Hooks, Lib

### `types/Marker.types.ts`
Defines the `iLocation` interface (a map location's text, route, position, description). Used by the unused `Highlighter` component.

### `types/pannellum.d.ts`
A **TypeScript declaration file**. Since Pannellum isn't a typed library, this tells TypeScript "there's a global `window.pannellum` object; treat it as `any`." Without this, `window.pannellum.viewer(...)` in the page files would be a type error.

### `hooks/use-mobile.ts` (exports `useIsMobile`)
A custom React hook that returns `true` if the screen is narrower than 768px. Used by `ParenMap` and `Town` to set different zoom levels on phones vs. desktops. It listens for screen-resize changes.

### `lib/utils.ts` (exports `cn`)
A one-function helper: `cn(...)` merges CSS class names intelligently using `clsx` + `tailwind-merge` (so conflicting Tailwind classes resolve correctly). It's used inside the `Button` and `Tooltip` components. This is a standard shadcn/ui utility.

---

## 11. Public Assets (`public/`)

Files here are served directly (referenced as `/assets/...`):
- `assets/city/1-TOP VIEW.jpeg` → the ParenMap background.
- `assets/city/2-PERSPECTIVE.jpeg` → the Town background.
- `assets/city/LOGO.JPG` → the KBRC logo in the header.
- `assets/city/compressed/*.jpg` → the 12 full-size room/street panoramas.
- `assets/city/thumbnails/*.webp` → small thumbnails for the strip.
- `assets/animations/cloud-*.png` → the floating cloud images.
- `assets/marker-*.png/webp`, `vite.svg` → misc marker/favicon images.

### `src/backup/street.tsx`
An **old copy** of `Street1.tsx` (using the single-scene destroy/recreate pattern). Kept as a backup and excluded from git via `.gitignore`. Not part of the live app.

---

## 12. Summary — The Mental Model

- **It's a 3-level drill-down:** *City map → Town buildings → 360° room tours.*
- **Pages** hold the screens; **routes in `App.tsx`** connect them; **`navigate()`** moves the user between them.
- **`data/` files are the content layer** — scenes and hotspots — kept separate from the display code.
- **Pannellum** does the heavy VR lifting; **Framer Motion** adds polish; **Tailwind** styles it; **Vite** builds it; **Vercel** hosts it.

### Key concept: How the 360° tour works
1. A **scene** = one 360° panorama image (a room or street).
2. Each scene has **hotspots** = clickable dots placed at specific angles (`pitch` = up/down, `yaw` = left/right).
3. Clicking a hotspot **loads the target scene** → you "walk" into the next room.
4. All this connectivity is defined purely in the **data files** (`streets-data.ts`, `ilyal-al-fursan.ts`).

---

## 13. Known Issues / Things To Fix

1. **Unused/legacy code:** `Map/Marker.tsx`, `Map/Highlighter.tsx`, `map-locations.ts`, `Marker.types.ts`, and most of `App.css` and `scenes.ts` are not used by the live pages — they're remnants of earlier designs.
2. **Broken back button:** `IlyalAlFursanStreet.tsx` navigates to `/iyal-al-fursan`, which isn't a defined route (only `/iyal-al-fursan/3d` exists).
3. **Missing images:** the `iyal-al-fursan` tour references image files (`/assets/iyal-al-fursan-1/*.webp`) that don't appear to exist in `public/assets/`.
4. **StrictMode disabled** in `main.tsx` (likely to keep Pannellum stable).

---

## Quick Command Reference

| Command | What it does |
|---------|-------------|
| `npm install` | Install all dependencies (first-time setup) |
| `npm run dev` | Start the local development server |
| `npm run build` | Build the production version |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Check code quality |

---

*Generated as a personal reference for the KBRC VR-360 project. Read this anytime you need to remember how the project works.*
