# Deploy Hira Corporation (hiraoep.com)

## Live URLs

- Website: https://hiraoep.com  
- Job Studio (staff only): https://hiraoep.com/studio  
- LinkedIn: https://www.linkedin.com/company/hira-corporation  
- GitHub: https://github.com/hiraoep/Hira-Corporation  

## Job Studio (secure admin)

Jobs published in Studio are stored in Cloudflare KV and appear on `/jobs` immediately.

### One-time Cloudflare setup (Pages project)

1. Open **Workers & Pages → hira-corporation (or your Pages project) → Settings → Functions**
2. **KV namespace bindings** → Add binding  
   - Variable name: `STORE`  
   - Create a new KV namespace (e.g. `hira-jobs`)
3. **Environment variables (Secrets)** → Add:

| Name | Value |
| --- | --- |
| `ADMIN_USERNAME` | `hiraadmin` |
| `ADMIN_PASSWORD` | *(the password shared privately by the agent)* |
| `SESSION_SECRET` | *(long random string shared privately)* |

4. Redeploy / retry deployment after saving bindings.

### Security model

- Password is **never** stored in the GitHub repo  
- HttpOnly + Secure + SameSite cookies  
- HMAC-signed session tokens in KV  
- Login rate limiting  
- Same-origin checks on write actions  

## Push / build

```bash
npm install
npm run build
git add .
git commit -m "Update site"
git push origin main
```

Cloudflare Pages should rebuild from GitHub automatically.

## Worker deploy (optional alternative)

```bash
npm run deploy
npx wrangler secret put ADMIN_PASSWORD
npx wrangler secret put SESSION_SECRET
```

Then attach `hiraoep.com` to the Worker if you host via Workers instead of Pages.
