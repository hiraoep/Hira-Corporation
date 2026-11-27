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
