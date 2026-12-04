# SA Dairies & Feeds — website

Website for **sadairiesandfeed.com**. Urdu (default) and English.

- Next.js (React) + TypeScript + Tailwind CSS
- Hosting: Vercel · Database (phase 2): Supabase

## Pages

| Route | What |
|---|---|
| `/ur`, `/en` | Home: hero with live WhatsApp order slip, products, how to order, why us, contact |
| `/ur/rates`, `/en/rates` | Rate list: share on WhatsApp, print |

`/` redirects to `/ur`.

## Edit products, prices, phone or text

Everything lives in [`src/lib/site.ts`](src/lib/site.ts).

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build check
```

## Design

Colours and type follow the Stitch design guide in
`stitch_sa_dairies_feed_platform/.../agriprecision_dairy_feed/DESIGN.md`.
The Impeccable design skill is in `.claude/skills/impeccable`.

## Phase 2

Customer app from the Stitch screens: login, orders and tracking, milk supply
account and ledger, lab certificates, feed mix builder; admin page for prices.
