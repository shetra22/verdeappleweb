# VERDÉ — Premium Apple Juice Scrollytelling Experience

> *Nature, Bottled to Perfection.*

A luxury single-page scrollytelling e-commerce web experience for **VERDÉ Apple Juice**, built with Next.js 14+ (App Router), TypeScript, Tailwind CSS, Framer Motion, GSAP, HTML5 Canvas, and Three.js / React Three Fiber.

## Tech Stack

- **Framework:** Next.js 14 (App Router, `output: 'export'` static export)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS (`darkMode: 'class'`, custom `verde-*` palette)
- **Typography:** `Outfit` via `next/font/google`
- **Animation:** Framer Motion + GSAP (`ScrollTrigger`) + HTML5 Canvas
- **3D Rendering:** Three.js + React Three Fiber + Drei
- **Icons:** Lucide React

## Project Structure

```text
app/
  globals.css                # Global styles, emerald/ivory selection, scrollbar, utilities
  layout.tsx                 # Root layout with Outfit font & SEO metadata
  page.tsx                   # 7-section scrollytelling orchestration & client cart state
components/
  Navbar.tsx                 # Fixed backdrop-blur navigation with custom SVG apple logo
  ProductBottleScroll.tsx    # 500vh sticky HTML5 Canvas 120-frame scrub engine + fallback
  ProductTextOverlays.tsx    # 4 staggered scroll-driven story overlays (0.1, 0.3, 0.6, 0.85)
  BrandStorySection.tsx      # Section 2: "FROM NATURE, WITH EXCELLENCE."
  IngredientsSection.tsx     # Section 3: "SIMPLICITY IS THE ULTIMATE LUXURY." + 3D stage
  CraftDetailsSection.tsx    # Section 4: "MEET YOUR NEW FAVOURITE."
  FreshnessSection.tsx       # Section 5: "FEEL THE FRESHNESS."
  BuyNowSection.tsx          # Section 6: "BRING HOME THE FRESHNESS."
  FinalCtaSection.tsx        # Section 7: "EXPERIENCE NATURE DIFFERENTLY."
  CartDrawer.tsx             # Interactive client-side shopping bag drawer
  Footer.tsx                 # 4-column luxury dark emerald footer with support dialogs & newsletter
  three/
    AppleScene.tsx           # R3F Canvas, studio lighting, camera presets & WebGL fallback
    AppleModel.tsx           # GLB-capable floating green apple with procedural fallback
    BottleModel.tsx          # GLB-capable sculpted VERDÉ bottle with condensation droplets
    JuiceSplash.tsx          # Golden-green translucent liquid splash ribbons
    ParticleField.tsx        # Responsive orchard/gold floating particle field
data/
  products.ts                # Product interface & VERDÉ Apple Juice data model
public/
  images/verde/              # 1.webp – 120.webp scroll sequence, hero-bottle.webp, reveal.mp4
  models/                    # Optional GLB models + manifest.json
```

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Run local development server**

   ```bash
   npm run dev
   ```

3. **TypeScript & lint verification**

   ```bash
   npx tsc --noEmit
   npm run lint
   ```

4. **Build static export (`out/`)**

   ```bash
   npm run build
   ```

## Custom Media & 3D Models

- **Image Sequence:** Place 120 WebP frames named `1.webp` through `120.webp` in `public/images/verde/`. If frames are missing, `ProductBottleScroll` gracefully falls back to a procedural HTML5 Canvas bottle & splash animation.
- **3D GLB Models (Optional):** Place `apple.glb` and/or `verde-bottle.glb` in `public/models/` and update `public/models/manifest.json` (e.g. `"/models/apple.glb"`). When unset or unavailable, procedural Three.js geometry is rendered automatically with zero console errors.
