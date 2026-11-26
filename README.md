# Hira Corporation — OEP Website

Government-licensed **Overseas Employment Promoter (OEP #1061/RWP)** website inspired by professional Gulf recruitment agencies (Islamic Manpower–style layout, navy/gold UI, Inter + Libre Franklin).

## Official BEOE details

| Field | Value |
| --- | --- |
| Licence | 1061 / RWP |
| Title | Hira Corporation |
| Proprietor | Muhammad Asghar |
| Status | Valid until 31 Dec 2028 |
| Office | Office No. 10-A, 1st Floor, Al-Falah Askaria, Committee Chowk, Rawalpindi |
| Phone | 051-5960641 |

## Visitor paths (homepage)

1. **Hiring** — employers request manpower  
2. **Gulf Jobs** — candidates browse openings  
3. **Technical Training Centers** — 50+ trade test centers across Pakistan  

## Job portal + admin

- Public jobs: `/jobs`  
- Admin portal: `/admin`  
- Default admin password: `HiraAdmin1061` (change in `src/data/content.ts`)  
- **Apply** opens Google Form: https://forms.gle/AfB2p3413NBKN6ex9  

After posting jobs in Admin, click **Export jobs.json**, replace `public/jobs.json`, and redeploy so every visitor sees the new list.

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

Connect your GitHub repo (`hiraoep/Hira-Corporation`) and attach your Cloudflare domain. SPA routing uses `public/_redirects`.
