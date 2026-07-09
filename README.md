# NexusAI — AI SaaS Landing Page

A premium, dark-theme landing page for a fictional AI infrastructure platform. Glassmorphism, animated gradient orbs, scroll-triggered reveals, and micro-interactions throughout — built to Awwwards-level polish.

**Deployment:** [View on Vercel](https://vercel.com/shourya-singhs-projects-4a2dcdb3/nexus-ai/89GrJRQuY27ePKrQBVn1HeKKbGLC)

## Highlights

- **Hero** with parallax gradient orbs and a mock AI dashboard — SVG line chart that draws itself, live-animating bars, and counting stat tiles
- **Interactive demo** — type a prompt and watch a simulated AI response stream in word by word
- **Bento features grid** with mouse-follow spotlight glow and animated SVG illustrations
- **Infinite logo marquee**, animated stat counters, terminal-style code walkthrough, pricing with a spring-physics billing toggle, masonry testimonials, accessible FAQ accordion, and a particle CTA
- **Custom cursor** (dot + spring-lagged ring) that reacts to interactive elements, auto-disabled on touch devices
- Fluid `clamp()` typography, film-grain noise overlay, `prefers-reduced-motion` support, WCAG-conscious focus states, and code-split below-fold sections

## Tech Stack

| | |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router, Turbopack) |
| Language | TypeScript |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) (CSS-first config) |
| Animation | [Framer Motion](https://www.framer.com/motion/) |
| Icons | [Lucide](https://lucide.dev) |
| Font | Geist / Geist Mono via `next/font` |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

For a production build:

```bash
npm run build
npm start
```

## Project Structure

```
app/
  layout.tsx        # Root layout, fonts, metadata, custom cursor
  page.tsx          # Section assembly (below-fold sections code-split)
  globals.css       # Design tokens, glass/glow utilities, animations
components/
  Navbar.tsx        # Scroll-aware glass navbar + mobile menu
  Hero.tsx          # Hero with animated dashboard preview
  LogoMarquee.tsx   # Infinite scrolling brand ticker
  Features.tsx      # Bento grid with spotlight hover
  Stats.tsx         # Scroll-triggered animated counters
  HowItWorks.tsx    # 4-step walkthrough with terminal blocks
  InteractiveDemo.tsx # Fake AI prompt/response widget
  Pricing.tsx       # 3-tier pricing with billing toggle
  Testimonials.tsx  # Masonry testimonial grid
  FAQ.tsx           # Animated accordion
  CTA.tsx           # Gradient card with floating particles
  Footer.tsx        # Links, newsletter, social icons
  CursorGlow.tsx    # Custom cursor effect
  BrandLogos.tsx    # Inline-SVG brand wordmarks
```

All visuals are CSS/SVG — no images, no external assets.
