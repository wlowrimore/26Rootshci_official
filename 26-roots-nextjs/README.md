# 26 Roots Handcrafted Instruments

One-page site for 26rootshci.com. Next.js (App Router) + React + Tailwind CSS.

## Run locally
```bash
npm install
npm run dev
```

## Deploy on Vercel
1. Push this folder to a GitHub repo (or run `vercel` from this folder with the Vercel CLI).
2. Import the repo in Vercel — it auto-detects Next.js, no settings to change.
3. In Vercel: Project → Settings → Domains → add `26rootshci.com` and `www.26rootshci.com`.
4. Vercel shows the DNS records to add. At Network Solutions (registrar):
   My Products → 26rootshci.com → Manage DNS / Advanced DNS.
   Delete the default parking A record, then add Vercel's records exactly as shown
   (typically A `@` → 76.76.21.21 and CNAME `www` → cname.vercel-dns.com — use
   whatever Vercel displays for your project).
5. Wait for DNS to propagate; Vercel issues the HTTPS certificate automatically.

## TODO before launch
- Pick an email provider and set its API key(s) — see `.env.example`.
  The form posts to `app/api/subscribe/route.js`, which already speaks
  Buttondown, Mailchimp, and Resend; whichever env vars are set in Vercel wins.
  Buttondown is the simplest start (free up to 100 subscribers):
  create an account, grab the API key from Settings -> API, set
  `BUTTONDOWN_API_KEY` in Vercel, redeploy.
- Swap the two design renderings in `public/images/` for real photos as builds finish.
