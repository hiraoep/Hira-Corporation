# Hira Corporation Website

Official marketing website for **Hira Corporation** — a multi-page React site ready for **Cloudflare Pages** (free plan) and a custom domain purchased through Cloudflare.

## Pages

- `/` — Home
- `/about` — Company story, timeline, leadership
- `/services` — Venture building, operations, technology, growth
- `/work` — Selected case studies
- `/contact` — Contact details + inquiry form

## Local development

```bash
npm install
npm run dev
```

Open the URL printed by Vite (default `http://127.0.0.1:3847`).

```bash
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## Deploy to Cloudflare Pages (recommended)

### 1. Put this code on your GitHub repo

This agent cannot push to `hiraoep/Hira-Corporation` (that account is not connected to Cursor). Push from your machine after downloading the project, or clone/copy the files into that repo:

```bash
# From a folder that contains this website code:
git init
git add .
git commit -m "Initial Hira Corporation website"
git branch -M main
git remote add origin https://github.com/hiraoep/Hira-Corporation.git
git push -u origin main
```

You can then set the GitHub repo to **private**. Cloudflare Pages still deploys private repos when connected with GitHub OAuth.

### 2. Create a Pages project

1. Open [Cloudflare Dashboard → Workers & Pages](https://dash.cloudflare.com/)
2. **Create** → **Pages** → **Connect to Git**
3. Select `hiraoep/Hira-Corporation`
4. Build settings:

| Setting | Value |
| --- | --- |
| Framework preset | Vite |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | `/` (default) |
| Node version | `20` (or latest LTS) |

5. Click **Save and Deploy**

SPA routing is already configured via `public/_redirects` (`/* → /index.html`).

### 3. Attach your Cloudflare domain

1. In the Pages project → **Custom domains** → **Set up a custom domain**
2. Enter the domain you bought on Cloudflare (apex and/or `www`)
3. Cloudflare will create/verify DNS automatically if the domain is on the same account
4. Wait for TLS to become **Active**

Typical DNS after connection:

- Apex `@` → Pages (CNAME flattening / proxied)
- `www` → your Pages project hostname

## Customize before launch

Edit `src/data/content.ts` for:

- Company email, phone, address
- Services, case studies, leadership bios
- Tagline and descriptions

Update contact inbox behavior in `src/components/ContactForm.tsx` if you later add Formspree or a Cloudflare Worker.

## Stack

- Vite + React + TypeScript
- Tailwind CSS v4
- React Router
- Static output for Cloudflare Pages free tier
