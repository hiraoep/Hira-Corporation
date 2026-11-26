# Go live on Cloudflare — hiraoep.com

## A) Push code to GitHub (`hiraoep/Hira-Corporation`)

From a machine logged into the **hiraoep** GitHub account:

```bash
git clone <this-project-or-download-zip>
cd Hira-Corporation   # or your folder with the site
git remote add origin https://github.com/hiraoep/Hira-Corporation.git
git branch -M main
git push -u origin main
```

Or in GitHub Desktop / Cursor: push this repo to `https://github.com/hiraoep/Hira-Corporation`.

---

## B) Connect Cloudflare Pages (recommended)

1. Open [Workers & Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages)
2. **Create** → **Pages** → **Connect to Git**
3. Authorize GitHub → select **`hiraoep/Hira-Corporation`**
4. Build settings:

| Setting | Value |
| --- | --- |
| Framework preset | Vite |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | `/` |
| Node version | `20` |

5. **Save and Deploy**

---

## C) Attach domain `hiraoep.com`

1. Open your Pages project → **Custom domains** → **Set up a domain**
2. Enter `hiraoep.com` (and optionally `www.hiraoep.com`)
3. Because the domain is already on Cloudflare, DNS is created automatically
4. Wait until status is **Active**

Recommended DNS (Cloudflare usually adds these):

- `hiraoep.com` → Pages (proxied)
- `www` → CNAME to your `*.pages.dev` hostname (proxied)

---

## Alternative: Direct Upload (no Git yet)

1. Run `npm run build` locally
2. Dashboard → Pages → **Upload assets** / Drag and drop the `dist` folder
3. Project name: `hiraoep`
4. Then attach `hiraoep.com` as in step C

Or with Wrangler (needs API token):

```bash
npx wrangler login
npm run deploy
```
