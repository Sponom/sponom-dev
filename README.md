# sponom.dev

Official website and standalone product landing pages for **Sponom Dev** — browser extensions, iOS apps, and web tools built to simplify everyday life.

**[Live Site → https://sponom.dev](https://sponom.dev)**

## Projects

- **[How’s AI Going?](https://sponom.dev/hows-ai-going/)** ([howsaigoing.org](https://howsaigoing.org/)) - Anonymous world map showing how everyday people actually use AI across work, study, and daily life (or why they skip it), with a 12-month "then & now" comparison.
- **[Decider](https://sponom.dev/decider/)** — iOS app that shuffles the options you are stuck on and plays a quick knockout round to get you moving. No account, no cloud, nothing leaves your phone.
- **[Recapz](https://sponom.dev/recapz/)** ([App Store](https://apps.apple.com/app/recapz-daily-reflection/id6757631286)) — Self reflection iOS app to capture how you feel in the moment and see your day as it really was.
- **[Quit Sugar](https://sponom.dev/quit-sugar/)** — iOS sugar-free tracker with a 60-second Craving SOS and Soft Slips that keep your streak.
- **[Screenshot YouTube Maker](https://chromewebstore.google.com/detail/screenshot-youtube-maker/nipmbloenddjdljjalhmcbaefpmfkgad)** — Chrome extension for capturing clean screenshots and thumbnails from any YouTube video.
- **[Your QR Code Generator](https://chromewebstore.google.com/detail/your-qr-code-generator/ampkcjdaobkjgigighjomgfcmomhgpnk)** — Lightweight Chrome extension to generate QR codes from any URL or text directly in your browser.

## Architecture & Engineering Highlights

- **Static-First Stack:** Next.js 16 (App Router with `output: "export"`), React 19, TypeScript, and Tailwind CSS v4.
- **8-Language Localization:** Full site translations across `en`, `es`, `fr`, `de`, `zh`, `ja`, `ko`, and `ru`, serving English at `/` and localized routes under `/[lang]`.
- **Product-Specific Visual Worlds:** Standalone landing pages (`/decider`, `/hows-ai-going`) use scoped Tailwind v4 `@theme` design tokens (`dc-`, `ha-`) and `next/font/google` typography so each product keeps its native look and feel.
- **Automated Deployment:** Builds and deploys to GitHub Pages automatically on push to `main` via [`.github/workflows/nextjs.yml`](./.github/workflows/nextjs.yml).

<details>
<summary>Local development</summary>

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

```bash
npm run lint
npm run build
```

</details>

## Contributing & License

This repository is public for transparency and GitHub Pages hosting. External pull requests and direct modifications are not accepted.

© 2026 Sponom Dev. All rights reserved.
