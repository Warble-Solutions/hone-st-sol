# Hone ST Solutions website

One Next.js app that serves two sites:

| Site | Production host | Code |
| --- | --- | --- |
| Main | `honestsol.com` | `src/app/(main)` |
| Digital Solutions | `digital.honestsol.com` | `src/app/(digital)/digital` |

`src/proxy.ts` picks the site from the host name. On `digital.*` hosts, `/contact` serves the `/digital/contact` page, and main-only pages such as `/brochure` redirect to the main site.

## Run locally

```bash
npm install
npm run dev
```

- Main site: http://localhost:3000
- Digital site: http://digital.localhost:3000 or http://localhost:3000/digital

## Settings

Copy `.env.example` to `.env.local` and fill in the values.

- `NEXT_PUBLIC_MAIN_SITE_URL` and `NEXT_PUBLIC_DIGITAL_SITE_URL` control links between the two sites. Set both in production, then rebuild, because they are read at build time.
- The Supabase and Resend keys are needed to save and email bookings and enquiries. Run `supabase/schema.sql` once to create the tables.

## Where content lives

| Content | File |
| --- | --- |
| Phone, email, address, social links | `src/lib/site-config.ts` |
| Programs, timings, prices | `src/data/programs.ts` |
| Blog articles | `src/data/blogs.ts` |
| Testimonials | `src/data/testimonials.ts` |
| Digital services and case studies | `src/data/digital-services.ts` |
| Page titles, canonical URLs, social previews | `src/lib/seo.ts` and each page's `metadata` |
| Accessible brand colours | `@theme` block in `src/app/globals.css` |

## Checks

```bash
npm run lint
npx tsc --noEmit
npm run build
```
