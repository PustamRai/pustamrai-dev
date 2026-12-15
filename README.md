# Portfolio

Personal portfolio of Pustam Rai, a full stack developer.

## Stack

- Next.js 16 (App Router) and React 19
- TypeScript
- Tailwind CSS v4
- shadcn/ui with Base UI primitives
- next-themes for light and dark modes
- Lucide icons

## Features

- Light and dark themes with warm-neutral tokens
- Subtle background grain and a cursor-following glow
- Responsive navbar with a mobile dropdown menu
- Project cards with hover-revealed details and links
- Static TypeScript content for skills, projects, and links

## Getting started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
pnpm build   # production build
pnpm start   # serve the production build
pnpm lint    # lint the codebase
```

## Structure

```text
src/
├── app/          # routes, layout, global styles
├── components/   # layout, shared and shadcn ui components
├── data/         # static portfolio content
├── features/     # homepage sections
└── types/        # shared TypeScript types
```

## Author

Pustam Rai
