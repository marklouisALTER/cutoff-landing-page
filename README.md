# Cutoff landing page

Static marketing site for **Cutoff**, the salary cutoff tracker for the 15th and 30th.

Next.js 16 (App Router, TypeScript) exported as plain HTML/CSS/JS, with Motion for scroll animation.

## Scripts

```bash
pnpm install
pnpm dev     # http://localhost:3000
pnpm build   # static site in out/
pnpm lint
```

Live at https://cutoff-landing-page.vercel.app (the default base for share images). For a custom domain later:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain pnpm build
```

## Structure

- `src/app` – layout, page, global tokens (`globals.css`, mirrors the app's theme)
- `src/components/sections` – one folder per section; everything below the hero is code-split in `LazySections.tsx` with skeletons
- `src/components/ui` – shared pieces (button, phone frame, reveal, skeleton)
- `src/content/site.ts` – all copy and links
- `public/screens` – real app screens (WebP)
