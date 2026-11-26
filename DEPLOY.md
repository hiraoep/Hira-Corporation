# Go live on Cloudflare — hiraoep.com

## Fast path (already started for you)

The site was deployed to a **temporary Cloudflare Worker**. You must claim it within **60 minutes** or it expires.

1. Open the **Claim URL** (from the agent message / chat)
2. Sign in with the **same Cloudflare account** that owns `hiraoep.com`
3. Complete the claim prompts

After claim:

1. Dashboard → **Workers & Pages** → worker **`hiraoep`**
2. **Settings → Domains & Routes → Add** → Custom Domain → `hiraoep.com` (and `www` if needed)
3. Turn off **GitHub Pages** custom domain on the empty repo (it currently breaks DNS with error 522)

Preview (temporary, may show a Cloudflare browser check):  
https://hiraoep.congruous-runner.workers.dev

---

## Push code to GitHub (`hiraoep/Hira-Corporation`)

This environment cannot push to the `hiraoep` GitHub account (no login for that user).

### Option 1 — Upload ZIP (easiest)

1. Download [hiraoep-site-source.zip](/opt/cursor/artifacts/hiraoep-site-source.zip)
2. On GitHub → `hiraoep/Hira-Corporation` → **Add file → Upload files**
3. Upload and commit to `main`

### Option 2 — Git from your PC

```bash
# unzip hiraoep-site-source.zip into a folder, then:
cd <folder>
git init
git add .
git commit -m "Initial Hira Corporation website"
git branch -M main
git remote add origin https://github.com/hiraoep/Hira-Corporation.git
git push -u origin main
```

Also: **GitHub → Settings → Pages → remove custom domain / disable Pages**.  
Hosting should be Cloudflare Workers/Pages only.

---

## Alternative: Cloudflare Pages from Git

After the repo has code:

1. [Workers & Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages) → **Create** → **Pages** → **Connect to Git**
2. Select **`hiraoep/Hira-Corporation`**
3. Build: `npm run build` · Output: `dist` · Node: `20`
4. Custom domains → add `hiraoep.com`

For SPA routing on Pages, add `public/_redirects` with:

```
/*    /index.html   200
```

(Workers SPA uses `not_found_handling` in `wrangler.toml` instead.)

---

## Direct Upload (Pages, no Git)

1. Download [hiraoep-pages-dist.zip](/opt/cursor/artifacts/hiraoep-pages-dist.zip)
2. Unzip → Dashboard → Pages → **Upload assets** → project `hiraoep`
3. Attach `hiraoep.com`
