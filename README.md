# Hira Corporation — OEP Website

Official website for **Hira Corporation**, a Government of Pakistan licensed **Overseas Employment Promoter (OEP #1061/RWP)**.

## Official BEOE details

| Field | Value |
| --- | --- |
| Licence title | Hira Corporation |
| Licence no. | 1061 / RWP |
| Proprietor | Muhammad Asghar |
| Status | Valid |
| Expiry | 31 December 2028 |
| Head office | Office No. 10-A, 1st Floor, Al-Falah Askaria, Committee Chowk, Rawalpindi, Punjab |
| Phone | 051-5960641 |

Verify on the [BEOE OEP list](https://beoe.gov.pk/list-of-oeps).

## Pages

- `/` — Home (licence, services, process, jobs)
- `/about` — Company & BEOE licence table
- `/services` — Industrial, domestic, visa, attestation
- `/jobs` — Openings
- `/submit-cv` — Candidate inquiry form
- `/contact` — Employer contact

## Local development

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

## Cloudflare Pages

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Output directory | `dist` |
| Node | `20` |

SPA routing uses `public/_redirects`.

## Customize

Edit `src/data/content.ts` for email, WhatsApp, live job openings, and any extra branch details.
