# Akash Yadav — Portfolio

A professional, dark-and-white personal portfolio for **Akash Yadav**, AI First Full Stack Developer. Built with Next.js 16, Tailwind CSS v4 and shadcn/ui (Base UI, `base-nova` style).

## Highlights

- Monochrome dark/light theme with a one-key toggle (press `d`) or the header button
- Hero, animated skill marquee, about + stats, experience timeline, capabilities, education & certifications, publications, and a contact CTA
- Scroll-reveal animations, fully responsive, accessible, statically rendered
- All content is data-driven from a single file: [`lib/profile.ts`](./lib/profile.ts)

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

## Other scripts

```bash
npm run build      # production build
npm run start      # serve the production build
npm run typecheck  # tsc --noEmit
npm run lint       # eslint
```

## Editing content

Everything (experience, skills, education, certifications, publications, links) lives in `lib/profile.ts`. Update that file and the UI updates automatically — no component changes needed.

## Tech

- [Next.js 16](https://nextjs.org) (App Router, Turbopack)
- [Tailwind CSS v4](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com) on Base UI
- [next-themes](https://github.com/pacocoursey/next-themes) for theming
- [lucide-react](https://lucide.dev) for icons
