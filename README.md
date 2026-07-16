# yt-dlp-media-tools.com

Marketing + docs website for **[yt-dlp-media-tools](https://github.com/corado-bogos/yt-dlp-media-tools)** (`ytmt`) — a beginner-friendly macOS terminal wrapper around yt-dlp.

Built with **[Astro](https://astro.build)** + **[Tailwind CSS v4](https://tailwindcss.com)**. Static, fast, and dark-first — matching the project's existing brand (terracotta on warm ink, editorial serif).

## Content is mirrored from the app repo

All copy — features, formats, the wizard steps, install commands, FAQ, legal, and the docs pages — is taken **verbatim** from the [yt-dlp-media-tools repository](https://github.com/corado-bogos/yt-dlp-media-tools). The single source of truth for shared content lives in [`src/data/site.ts`](src/data/site.ts); the `/docs/*` pages mirror `TROUBLESHOOTING.md`, `CHANGELOG.md`, and `SECURITY.md`.

## Develop

```bash
npm install
npm run dev        # http://localhost:4321
```

## Build

```bash
npm run build      # -> dist/
npm run preview    # serve the production build
```

## Structure

```
public/            og-card, favicon/icons, screenshots (webp), robots.txt, _headers
src/
  data/site.ts     shared content (verbatim from the app repo)
  layouts/         Base.astro (SEO/OG/JSON-LD), Docs.astro (docs shell)
  components/      Navbar, Hero, TerminalWindow, Features, HowItWorks, Formats,
                   Install, Options, FAQ, LegalBand, Footer, CommandBlock, Icon …
  pages/
    index.astro    landing page
    docs/          hub + troubleshooting / changelog / security (mirrored)
```

## Deploy

Hosted on **Cloudflare Pages**. See [DEPLOY.md](DEPLOY.md) for the full steps (connect repo, build settings, custom domain).

- Build command: `npm run build`
- Output directory: `dist`

## License

Site code follows the project's [personal & educational use license](https://github.com/corado-bogos/yt-dlp-media-tools/blob/main/LICENSE.md). Not affiliated with YouTube, Google, or any supported platform.
