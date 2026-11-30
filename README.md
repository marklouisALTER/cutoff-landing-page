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

## Releasing a new Android build

The site's **Download for Android** button serves the newest GitHub release's `cutoff-android.apk`. After bumping the
version in the app (`app.json`) and building with EAS:

```bash
pnpm release:android              # newest finished EAS Android build
pnpm release:android <build-id>   # a specific build
pnpm release:android --build      # run a new EAS preview build first
pnpm release:android --dry-run    # check without uploading
```

It downloads the APK, creates the release `android-v<version>` as latest, checks the live link, and updates the
size/version line in `src/content/site.ts` (commit and push that to update the text on the site).
