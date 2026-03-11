# Havia Website

Marketing site for Havia AI — property maintenance coordination platform.

## Tech Stack

- **React 18** + **Vite** + **TypeScript** + **Tailwind CSS**
- Deployed on **Vercel** at `havia-website.vercel.app` / `thehavia.com`
- Font: **Inter** (substitute for TWK Lausanne from brand guidelines)

## Commands

```bash
npm run dev      # Dev server on localhost:8080
npm run build    # Production build
npm run preview  # Preview production build
```

## Architecture

Single-page marketing site. 6 source files total:

- `src/pages/Index.tsx` — **THE entire homepage** (nav, hero, steps, results, CTA, footer)
- `src/pages/NotFound.tsx` — 404 page
- `src/App.tsx` — Router shell + Vercel Analytics
- `src/main.tsx` — Entry point
- `src/index.css` — Inter font import + base styles
- `src/vite-env.d.ts` — Vite type declarations

## Brand Guidelines (v6)

All styling uses inline Tailwind classes with hex brand colors. No CSS variable indirection.

| Token | Hex | Role |
|-------|-----|------|
| Havia Blue | `#1845E3` | Primary CTAs, logo, accents |
| Deep Cobalt | `#0D2FA8` | Hover states |
| Electric | `#3B6AFF` | Links, active states |
| Wash | `#B3C5FF` | Dividers, secondary UI |
| Whisper | `#E8EEFF` | Subtle backgrounds, borders |
| Ice | `#F2F5FF` | Section backgrounds |
| Havia Dark | `#0A0F2C` | Headlines, dark sections, footer |
| Cool Gray | `#5C6070` | Body text |

Typography: Single typeface (Inter), weight variation for hierarchy. Medium 500 for headings, Regular 400 for body. Tight tracking on large type (`-0.03em`), open tracking on uppercase labels (`+0.08em`).

Single-color rule: only cobalt blue variations, no secondary accent colors.

## Key Links

- Book a Demo: https://cal.com/aashrith-v/havia-demo
- EF link: https://www.joinef.com/
- Contact: anvith@thehavia.com
