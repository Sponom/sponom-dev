# sponom.dev Landing Updates

- When the user says "обнови лендинг" ("update the landing"), complete the full cycle without stopping to ask:
  1. Update the requested pages/components and keep `src/components/Projects.tsx` status, `public/llms.txt`, and `public/llms-full.txt` in sync.
  2. Verify with `npm run lint` and `NEXT_TELEMETRY_DISABLED=1 ./node_modules/.bin/next build --webpack` (prefer `--webpack` if default Turbopack `next build` hangs in sandbox).
  3. Immediately `git add`, `git commit`, and `git push origin main` (which deploys via GitHub Pages).
