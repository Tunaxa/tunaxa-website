# Tunaxa Website

Tunaxa is a Next.js website for an enterprise software ecosystem and custom engineering studio. The site presents Tunaxa's mission, services, product suite, and company updates through a technical visual system built around grid textures, pixel indicators, cut-corner controls, and framed product artwork.

## What is included

### Pages

- `/` - Landing page with the Tunaxa value proposition, ecosystem metrics, company dispatch, and footer navigation.
- `/about` - Mission, purpose, vision, and an overview of the product ecosystem.
- `/services` - Custom web and mobile development, API integration, data extraction, sales operations, and growth marketing services.
- `/our-products` - Product cards and feature summaries for the AXA suite.

### Product suite

- **AXA Workspace** - Documents, team chat, tasks, and file storage.
- **AXA CRM** - Sales pipelines, contacts, follow-ups, and revenue analytics.
- **AXA Pass** - Encrypted credential vaults and role-based password sharing.
- **AXA Sign** - Digital signatures, contract templates, and audit trails.
- **AXA Book** - Calendar sync, booking links, reminders, forms, and payments.

## Tech stack

- Next.js 16 with the App Router
- React 19 and TypeScript
- Tailwind CSS 4 via PostCSS
- `next/font` with Geist Mono
- Next Image for local and remote image assets

## Getting started

### Prerequisites

- Node.js and npm

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in a browser.

## Available scripts

| Command         | Description                                 |
| --------------- | ------------------------------------------- |
| `npm run dev`   | Start the local Next.js development server. |
| `npm run build` | Create a production build.                  |
| `npm run start` | Serve the production build locally.         |
| `npm run lint`  | Run the ESLint configuration.               |

## Project structure

```text
app/
  page.tsx                    # Home page
  layout.tsx                  # Root layout, metadata, fonts, and navbar
  globals.css                 # Tailwind import and global styles
  about/page.tsx              # About route
  services/page.tsx           # Services route
  our-products/page.tsx       # Product suite route
  components/                 # Shared page sections and UI primitives
public/                       # Product graphics, logos, and static assets
```

Product preview graphics live in `public/` as SVG files. The main Tunaxa mark is available at `public/logo.svg`; existing PNG branding assets are retained for compatibility with the current navbar implementation.

## Implementation notes

- The shared navigation and footer are rendered from the root layout and page components.
- Product and service content is currently defined as local arrays in the relevant page/component files.
- Several navigation targets, including pricing, contact, work, and privacy, are placeholders or page anchors and may need dedicated sections before launch.
- Social icons in the footer use remote images hosted on `framerusercontent.com`; keep the matching host configuration in `next.config.ts` if those assets change.

## Learn more

- [Next.js documentation](https://nextjs.org/docs)
- [Next.js App Router guide](https://nextjs.org/docs/app)
- [Tailwind CSS documentation](https://tailwindcss.com/docs)
