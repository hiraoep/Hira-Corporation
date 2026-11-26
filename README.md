# Hira Corporation — OEP Website

Government-licensed **Overseas Employment Promoter (OEP #1061/RWP)** website (navy/gold recruitment UI, Inter + Libre Franklin).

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

## Visitor paths (homepage)

1. **Hiring** — employers request manpower  
2. **Gulf Jobs** — candidates browse openings  
3. **Technical Training Centers** — 50+ trade test centers across Pakistan  

## Job portal

- Public jobs: `/jobs` (data from `public/jobs.json`)  
- **Apply** opens Google Form: https://forms.gle/AfB2p3413NBKN6ex9  
- To add or change openings, update `public/jobs.json` and redeploy  

## Local run

```bash
npm install
npm run dev
```

## Cloudflare Pages

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Output directory | `dist` |
| Node | `20` |

SPA routing uses `public/_redirects`.
