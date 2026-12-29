# DT Agency Services website

## Run locally (Node.js 20.9+)
    npm install
    cp .env.example .env.local
    npm run dev        # http://localhost:3000
    npm run build && npm start   # production check

## Edit content (lib/data.ts)
- Services: `divisions`, each row is [title, description, benefit, deliverable]
- Portfolio: `projects` (cat = index in `categories`). The "Concept project" label is in components/gallery.tsx; make it conditional before adding client work
- Team: replace the `team` map with real entries; photos go in public/team/
- Careers: `jobs`. Contact, social and booking links: `contact`

## Forms (required setup)
Forms email you through Resend. Until configured they say "Not sent" and nothing is delivered or stored.
1. Create a Resend account and verify your domain.
2. Set RESEND_API_KEY, INQUIRY_TO, INQUIRY_FROM (an address on that domain).
3. Submit both forms and confirm the emails arrive.
Before heavy traffic, add rate limiting (for example in Vercel Firewall). The honeypot alone will not stop determined spam.

## Google Analytics
Create a GA4 property and web stream, set NEXT_PUBLIC_GA_ID to its Measurement ID, redeploy. Add a consent banner before enabling it for UK/EU visitors.

## Deploy on Vercel
1. Push this folder to a GitHub repository.
2. In Vercel: Add New > Project, import it (Next.js is detected).
3. Add the variables from .env.example, then Deploy. Redeploy after changing any.
Check that your Vercel plan permits commercial use.

## Connect a domain
1. Buy a domain from any registrar.
2. Vercel project > Settings > Domains > add it.
3. Copy the DNS records Vercel shows into the registrar.
4. Set NEXT_PUBLIC_SITE_URL to https://yourdomain and redeploy.
