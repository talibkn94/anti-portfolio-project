# Talib Mohammad — Senior Backend Engineer Portfolio

A dark, futuristic personal portfolio site built with **Next.js 16**, **React 19**, **Tailwind CSS v4**, **Framer Motion**, **GSAP**, and **Three.js**. Showcases fintech infrastructure, OTT streaming systems, and cloud-native backend engineering.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| UI Library | React 19 |
| Styling | Tailwind CSS v4 (`@import "tailwindcss"`) |
| Animations | Framer Motion 12, GSAP 3 |
| 3D / WebGL | Three.js 0.184, React Three Fiber, Drei |
| Icons | Devicon CDN via `TechIcon` component |
| Deployment | Vercel |
| Language | TypeScript 5 |

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout — fonts, metadata (Server Component)
│   ├── page.tsx            # Root page — assembles all sections (Client Component)
│   └── globals.css         # Design tokens, Tailwind v4 @theme, keyframes, utilities
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── LoadingScreen.tsx   # Terminal boot sequence animation
│   │
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── FintechSection.tsx
│   │   ├── StreamingSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── SystemDesignSection.tsx
│   │   ├── GitHubMetrics.tsx
│   │   ├── CertificationsSection.tsx
│   │   └── ContactSection.tsx
│   │
│   ├── shared/
│   │   ├── GlowCard.tsx        # Mouse-follow spotlight card
│   │   ├── SectionHeader.tsx
│   │   ├── TechIcon.tsx        # Devicon CDN icon renderer
│   │   ├── AnimatedCounter.tsx
│   │   ├── MarqueeSlider.tsx
│   │   └── BentoGrid.tsx
│   │
│   └── three/
│       ├── ParticleField.tsx   # WebGL particle background (ssr: false)
│       ├── TechOrbit.tsx       # Orbiting tech icons sphere (ssr: false)
│       └── FloatingGrid.tsx    # Animated 3D grid plane (ssr: false)
│
├── data/
│   ├── experience.ts       # 3 roles — Fintech/SaaS, Streaming, Cloud
│   ├── projects.ts         # 7 featured projects with metrics
│   ├── skills.ts           # 33 skills with categories and proficiency
│   └── techIcons.ts        # Devicon slug map for TechIcon
│
├── hooks/
│   ├── useMousePosition.ts
│   ├── useScrollProgress.ts
│   └── useInView.ts
│
└── lib/
    ├── utils.ts            # cn() helper (clsx + tailwind-merge)
    └── animations.ts       # Framer Motion variant presets
```

---

## Getting Started

### Prerequisites

- **Node.js** >= 20.x
- **npm** >= 10.x

```bash
node -v   # should be >= 20
npm -v    # should be >= 10
```

### Install & Run

```bash
# 1. Clone the repository
git clone https://github.com/talibkn94/anti-portfolio-project.git
cd anti-portfolio-project

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

```bash
npm run dev      # Development server with hot reload (localhost:3000)
npm run build    # Production build — outputs to .next/
npm run start    # Start production server (requires build first)
npm run lint     # Run ESLint
```

---

## Production Build

```bash
npm run build
npm run start
```

---

## Deployment on Vercel

This project is pre-configured for Vercel via `vercel.json`:

```json
{
  "framework": "nextjs",
  "buildCommand": "next build",
  "devCommand": "next dev",
  "installCommand": "npm install",
  "outputDirectory": ".next"
}
```

**Deploy in one click:**

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/talibkn94/anti-portfolio-project)

Or via CLI:

```bash
npm i -g vercel
vercel
```

---

## Design System

All design tokens are in `src/app/globals.css` under `@theme inline`:

| Token | Color |
|---|---|
| `electric-blue` | `#00d4ff` |
| `neon-purple` | `#a855f7` |
| `neon-green` | `#10b981` |
| `neon-cyan` | `#00ffff` |
| `neon-pink` | `#ec4899` |

Custom utilities: `.glass`, `.card`, `.gradient-text`, `.glow-blue`, `.bg-grid`, `.bg-dots`, `.animate-marquee`

---

## Important Notes

- **Three.js components** (`ParticleField`, `TechOrbit`, `FloatingGrid`) are always dynamically imported with `{ ssr: false }` — they require WebGL and cannot run on the server.
- **`page.tsx` is `"use client"`** — it manages `LoadingScreen` state which requires browser hooks.
- **Tailwind v4** uses `@import "tailwindcss"` — do not replace with the old `@tailwind base/components/utilities` directives.
- **ContactSection** uses a mock submit handler — connect a real backend (Resend, Nodemailer) before production.
- **GitHubMetrics** uses randomly generated heatmap data — no GitHub API token required.

---

## License

MIT — fork and customize freely for your own portfolio.
