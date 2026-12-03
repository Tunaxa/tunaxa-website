# Tunaxa Website

Next.js App Router website for Tunaxa, built with TypeScript, Tailwind CSS and ESLint.

## Getting Started

Install dependencies and start the development server:

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Scripts

```bash
npm run dev     # start the Next.js dev server
npm run lint    # run ESLint
npm run build   # production build
npm run start   # serve the production build
npx tsc --noEmit # TypeScript type check
```

## Project Structure

```text
src/
  app/                  Next.js App Router routes, layouts and API handlers
  components/
    ui/                 Shared atomic UI components
    layout/             Shared layout components (header, footer, containers)
  hooks/                Shared React hooks
  lib/                  Utilities and shared helpers
  types/                Shared TypeScript types
public/                 Static assets
```

The `@/*` alias resolves to `src/*` first, then the repository root. Shared code should use it, for example:

```tsx
import { cn } from "@/lib/cn";
import { CornerBrackets, PixelIndicator } from "@/components/ui";
import { Footer, Navbar } from "@/components/layout";
```

## Design Tokens

Tunaxa design tokens live in `tailwind.config.ts` and are loaded by `app/globals.css` through `@config`.

- Colors: `tunaxa-blue`, `tunaxa-navy`, `tunaxa-sky`, `tunaxa-ice`, `tunaxa-surface`, `tunaxa-muted`, `tunaxa-border`, `tunaxa-gold`, `tunaxa-error`
- Fonts: `font-sans`, `font-mono` (backed by `next/font` CSS variables)
- Shadows: `shadow-card`, `shadow-card-hover`, `shadow-cta`
- Radii: `rounded-card`, `rounded-button`
- Breakpoints: `xs` (375px) and `3xl` (1800px)

Use these tokens instead of hardcoded colors and spacing values.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
