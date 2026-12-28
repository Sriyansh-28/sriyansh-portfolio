# Sriyansh — Portfolio

A world-class, recruiter-focused personal portfolio for an M.Tech AI student moving into **research engineer / applied scientist** roles.
Minimal, elegant, futuristic and premium — built with the modern React stack and a
motion-first design language.

> **Live:** update `SITE.url` in `constants/site.ts` after your first deploy.

---

## ✨ Highlights

- **Next.js 15 (App Router)** + **React 19** + **TypeScript** (strict)
- **Tailwind CSS** design system with a fully token-driven dark/light theme
- **Framer Motion** everywhere — scroll reveals, parallax blobs, magnetic buttons,
  staggered entrances, animated counters, typing effect, floating particles
- **shadcn/ui-style** primitives (hand-authored, zero heavyweight UI deps)
- **Command palette (⌘K)**, custom cursor, loading screen, scroll progress bar,
  back-to-top, project filtering, glassmorphism, noise texture, gradient borders,
  animated grid background
- **SEO complete** — metadata, OpenGraph, Twitter cards, `robots`, `sitemap`,
  web manifest, JSON-LD structured data, and dynamically generated OG image
- **Accessible** — semantic landmarks, ARIA labels, keyboard navigation, skip link,
  `prefers-reduced-motion` support, WCAG-minded contrast
- **Performant** — Server Components by default, font optimization, lazy client
  islands, GPU-friendly animations

## 🧱 Sections

1. **Hero** — typing animation, animated profile ring, floating AI particles, CTAs
2. **About** — a story, not a checklist
3. **Experience** — animated vertical timeline (Amazon ML Summer School, M.Tech, projects, research)
4. **Featured Projects** — premium cards with metrics, highlights, stack + filtering
5. **Tech Stack** — animated skill cloud + marquee
6. **Research** — publication card (IJRASET, peer-reviewed)
7. **Achievement** — animated statistic counters (Amazon ML Summer School)
8. **GitHub** — contribution graph, stats and pinned repositories
9. **Contact** — links + working (mailto) contact form
10. **Footer** — minimal, "Designed & Built by Sriyansh"

---

## 🚀 Getting started

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev
# → http://localhost:3000

# 3. Production build
npm run build && npm start
```

Requires **Node.js 18.18+** (Node 20/22 recommended).

### Scripts

| Script              | Description                       |
| ------------------- | --------------------------------- |
| `npm run dev`       | Start the dev server              |
| `npm run build`     | Production build                  |
| `npm start`         | Serve the production build        |
| `npm run lint`      | Run ESLint                        |
| `npm run type-check`| TypeScript type-check (no emit)   |
| `npm run commit-activity` | Refresh the commit graph from the public repositories |

---

## 🛠 Customization

Almost everything is data-driven — edit these and the UI updates:

| What                         | Where                        |
| ---------------------------- | ---------------------------- |
| Name, role, links, email     | `constants/site.ts`          |
| Timeline, projects, skills, research, stats, repos | `constants/data.ts` |
| Colors & theme tokens        | `app/globals.css` (CSS vars) + `tailwind.config.ts` |
| SEO / metadata               | `lib/metadata.ts`            |
| Résumé file                  | `public/resume.pdf`          |

**Colors** are defined once as HSL CSS variables in `app/globals.css`:

```
Background #09090B · Cards #111827 · Primary #6366F1 · Accent #06B6D4
Text #F8FAFC · Muted #94A3B8
```

> After deploying, set `SITE.url` in `constants/site.ts` to your real domain so
> OpenGraph, the sitemap and canonical URLs are correct.

---

## 📁 Project structure

```
app/                 # App Router — layout, page, SEO routes, OG image, icon
  layout.tsx         # Fonts, metadata, providers, global chrome
  page.tsx           # Section composition
  globals.css        # Design tokens + utilities
  sitemap.ts robots.ts manifest.ts opengraph-image.tsx icon.tsx not-found.tsx
components/
  ui/                # shadcn-style primitives (button, card, badge, input…)
  shared/            # Animation building blocks (reveal, particles, counter…)
  layout/            # Navbar, footer, command palette, cursor, chrome
  sections/          # The 9 page sections
constants/           # Site config + all portfolio data
hooks/               # useMounted, useMediaQuery, useActiveSection…
lib/                 # utils + metadata
providers/           # theme provider
types/               # shared TypeScript types
public/              # resume.pdf + static assets
```

---

## ☁️ Deployment

### Vercel (recommended)

1. Push this repo to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new).
3. Framework preset **Next.js** is detected automatically — no config needed.
4. Deploy. Then set `SITE.url` to your Vercel domain and redeploy.

### Any Node host

```bash
npm run build
npm start   # serves on $PORT (default 3000)
```

### Static export

This site uses dynamic OG/icon generation. To fully static-export, remove
`app/opengraph-image.tsx` + `app/icon.tsx` and add `output: "export"` to
`next.config.mjs`.

---

## 📄 License

MIT © Sriyansh

Designed & Built by **Sriyansh**.
