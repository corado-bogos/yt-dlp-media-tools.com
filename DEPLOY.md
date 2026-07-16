# Deploying to Cloudflare Pages

Two options. **Option A (Git integration)** is recommended — every push auto-builds and deploys.

## Prerequisites

- A GitHub repo for this site, e.g. `corado-bogos/yt-dlp-media-tools.com`
- A Cloudflare account (free plan is fine)

---

## Option A — Connect the GitHub repo (recommended)

1. Push this folder to a new GitHub repo:
   ```bash
   git init
   git add -A
   git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/corado-bogos/yt-dlp-media-tools.com.git
   git push -u origin main
   ```
2. In the Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to Git**.
3. Pick the repo, then set:
   - **Framework preset:** Astro
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. **Save and Deploy.** You'll get a `*.pages.dev` URL within a minute.

## Option B — Direct upload with Wrangler (no Git needed)

```bash
npm run build
npx wrangler pages deploy dist --project-name yt-dlp-media-tools
```

(You'll be asked to log in to Cloudflare the first time.)

---

## Custom domain: yt-dlp-media-tools.com

1. In the Pages project: **Custom domains → Set up a custom domain** → enter `yt-dlp-media-tools.com`.
2. If the domain is **already on Cloudflare**, the DNS record is added automatically.
   If it's **registered elsewhere**, add the DNS records Cloudflare shows you (a `CNAME`
   for `www` and the apex record it provides), or move the domain's nameservers to Cloudflare.
3. HTTPS certificates are issued automatically. Add `www` as a second custom domain and
   redirect it to the apex if you want both.

---

## Notes

- Security headers and cache rules ship in [`public/_headers`](public/_headers) — Cloudflare Pages applies them automatically.
- `robots.txt` and `sitemap-index.xml` are generated into `dist/`; the sitemap is referenced from `robots.txt`.
- The site is fully static — no server, environment variables, or runtime needed.
