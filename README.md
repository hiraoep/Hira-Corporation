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
| Operating since | 1990 |
| Status | Valid until 31 Dec 2028 |
| Musaned | Registered |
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

### Google Tag Manager, Analytics & Search Console

1. **Google Tag Manager** — already installed on the site as `GTM-K5DR63NT`  
   - In GTM, publish a container that fires your GA4 / ads tags  
   - SPA page views push a `page_view` event to `dataLayer` on every route change  

2. **Google Search Console**  
   - Verification file is live: `/googlef9ca1c190f2bc81d.html`  
   - After verify: Sitemaps → submit `https://hiraoep.com/sitemap.xml`  

3. **Optional GEO boost**  
   - Create / claim a Google Business Profile for the Rawalpindi office  
   - Keep Name / Address / Phone identical to the website and `llms.txt`
