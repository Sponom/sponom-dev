@~/dev/personal/CLAUDE.md

# sponom.dev

- Pushing `main` deploys the site (GitHub Pages, `.github/workflows/nextjs.yml`).
- Product landings set their own tab icon through `icons` in their metadata (`src/components/*Landing.tsx`); the main favicon is `public/favicon.ico`.
- Social links: `src/components/SocialLinks.tsx`; keep `public/llms.txt` and `public/llms-full.txt` in sync with it.
