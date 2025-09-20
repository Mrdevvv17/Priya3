# Surprise Love Site (GitHub Pages Ready)

Romantic Next.js + Tailwind site with floating hearts and background music.

## Local
```bash
pnpm install
pnpm dev
```

## Deploy to GitHub Pages (auto)
1. Push this repo to GitHub.
2. Go to **Settings → Pages**, set **Source** to *GitHub Actions*.
3. The included workflow builds and deploys automatically on pushes to `main`.

### Notes
- Static export is enabled (`output: 'export'`), images unoptimized.
- Relative audio path (`love-song.mp3`) so it works under `/username/repo`.
