# inferdove-web

Frontend for InferDove. Today it serves the public marketing site; the customer portal (dashboards, Data Health, report builder, AI analyst, administration) will be added to this same Next.js app and talk to the Django API in `inferdove-api`.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4 (design tokens in `app/globals.css`)
- [lucide-react](https://lucide.dev) icons
- Self-hosted Inter and Plus Jakarta Sans variable fonts (SIL OFL 1.1), so builds never depend on Google Fonts

## Getting started

Requires Node.js 20.9 or later.

```bash
npm install
cp .env.example .env.local   # optional; sensible defaults are built in
npm run dev                  # http://localhost:3000
```

Other scripts: `npm run build`, `npm start`, `npm run lint`.

## Environment variables

| Variable | Default | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://inferdove.com` | Canonical URL for metadata, sitemap and social cards |
| `NEXT_PUBLIC_CONTACT_EMAIL` | `hello@inferdove.com` | Where "Book a demo" and "Email us" point |
| `NEXT_PUBLIC_API_BASE_URL` | — | Reserved for the portal (Django API) |

## Project structure

```
app/
  (marketing)/          Public site: layout with header/footer, landing page
  fonts/                Self-hosted variable fonts
  layout.tsx            Root layout: fonts, global metadata
  globals.css           Tailwind v4 theme tokens (brand colors, fonts, animations)
  opengraph-image.tsx   Social share card (generated at build time)
  icon.png, apple-icon.png, robots.ts, sitemap.ts, not-found.tsx
assets/og/              Fonts used only by the social share card
components/
  marketing/            Header, hero, page sections, footer, logo
  ui/                   Shared primitives (Button, Card, Section, ...)
lib/site.ts             Site name, URLs, contact email, navigation
public/brand/           Logo marks
```

### Adding the customer portal

Keep the marketing site and the product separate with route groups, so each has its own layout:

```
app/
  (marketing)/   public pages (no auth)
  (app)/         signed-in portal, e.g. /dashboards, /data-health, /reports
```

The portal should call the Django API from Server Components or Route Handlers where possible, so tenant context and tokens stay on the server. Never trust a tenant or hotel ID from the browser; the API resolves access.

## Content guidelines

The public site is a teaser. Keep architecture details, vendor names, pricing, roadmap and team information out of it; those belong in the intro call and the pitch deck.

## Deploying to Vercel

1. Import the `InferDove/inferdove-web` repo in Vercel. The framework preset is detected automatically; no build settings need changing.
2. Set `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_CONTACT_EMAIL` for the Production environment.
3. Once `inferdove.com` is registered, add it (and `www.inferdove.com`, redirecting to the apex) under **Settings → Domains** and follow the DNS instructions.
