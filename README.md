# Hira Corporation — OEP Website

Government-licensed **Overseas Employment Promoter (OEP #1061/RWP)** website.

**Live:** https://hiraoep.com  
**LinkedIn:** https://www.linkedin.com/company/hira-corporation  
**Job Studio:** https://hiraoep.com/studio  

## Official BEOE details

| Field | Value |
| --- | --- |
| Licence | 1061 / RWP |
| Title | Hira Corporation |
| Proprietor | Muhammad Asghar |
| Status | Valid until 31 Dec 2028 |
| Office | Office No. 10-A, 1st Floor, Al-Falah Askaria, Committee Chowk, Rawalpindi |
| WhatsApp / Mobile | +92 349 0307920 |
| Office phone | 051-5960641 |

## Features

- Hiring / Gulf Jobs / Training Centers visitor paths  
- Live job portal fed by secure Job Studio  
- Apply → Google Form  
- BEOE trust signals + LinkedIn  

## Local development

```bash
npm install
npm run dev          # frontend on :3847
npm run dev:worker   # full API + site on :8788
```

## Job Studio

Staff login at `/studio`. Published jobs are stored in Cloudflare KV and show on `/jobs` immediately.

Configure Cloudflare secrets (never commit passwords):

- `ADMIN_USERNAME`
- `ADMIN_PASSWORD`
- `SESSION_SECRET`
- KV binding name: `STORE`

See `DEPLOY.md`.

## SEO, GEO & AI citation (already in the site)

Shipped on https://hiraoep.com:

- Per-page titles, descriptions, Open Graph, canonical URLs  
- Organization / LocalBusiness JSON-LD (licence, address, leadership phones)  
- `sitemap.xml`, `robots.txt` (AI crawlers allowed; `/studio` blocked)  
- `llms.txt` for AI citation of official facts  

### Google Analytics & Search Console (you must connect — we cannot log into Google for you)

1. **Google Analytics 4**  
   - Open [Google Analytics](https://analytics.google.com/) → Admin → Create property for `hiraoep.com`  
   - Copy the Measurement ID (`G-XXXXXXXX`)  

2. **Google Search Console**  
   - Open [Search Console](https://search.google.com/search-console) → Add property → URL prefix `https://hiraoep.com`  
   - Choose **HTML tag** verification → copy the `content="..."` token  
   - After verify: Sitemaps → submit `https://hiraoep.com/sitemap.xml`  

3. **Wire into this site (Cloudflare Pages)**  
   - Pages project → Settings → Environment variables (Production):  
     - `VITE_GA_MEASUREMENT_ID` = `G-XXXXXXXX`  
     - `VITE_GSC_VERIFICATION` = your Search Console token  
   - Trigger a new production deploy / rebuild  

Or paste the Search Console meta tag into `index.html` where the comment shows, commit, and push.

4. **Optional GEO boost**  
   - Create / claim a Google Business Profile for the Rawalpindi office  
   - Keep Name / Address / Phone identical to the website and `llms.txt`
