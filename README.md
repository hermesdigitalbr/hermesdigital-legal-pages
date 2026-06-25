# Hermes Digital Legal Pages

Legal pages for Lull and Hermes Digital products. Built with Next.js, exported as static HTML.

## Pages

- **Privacy Policy** (`/lull/privacy`)
- **Support & Terms** (`/lull/support`)
- **Home** (`/`)

## Setup

```bash
bun install    # or npm/yarn
bun run dev    # → http://localhost:3000
```

## Build & Deploy

### Static Export (for Vercel, Netlify, GitHub Pages)

```bash
bun run build   # Generates static files in ./out/
```

Then deploy the `out/` folder to:

- **Vercel**: Push to Git, connect repo, auto-deploys from `next.config.mjs` export config
- **Netlify**: Connect repo or drag `out/` folder
- **GitHub Pages**: Push `out/` to `gh-pages` branch
- **Any Static Host**: Upload `out/` folder

### Vercel (Recommended)

```bash
bun add -g vercel
vercel           # Follow prompts, auto-detects Next.js
```

## URLs (Post-Deploy)

Once deployed to `hermesdigital.app`:

- Privacy Policy: `https://www.hermesdigital.app/lull/privacy`
- Support: `https://www.hermesdigital.app/lull/support`
- Home: `https://www.hermesdigital.app/`

Update these URLs in:
- `app/store.config.json` (Lull app metadata)
- App Store Connect
- Google Play Console

## Customization

Edit the React components in `app/*/page.tsx` or update styling in `app/globals.css`. The site auto-rebuilds on save during dev.

## License

© 2026 Hermes Digital. All rights reserved.
