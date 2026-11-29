# vleads: B2B performance marketing website

Next.js 16 site for Vijay Kumar, with a real back end: every form submission is emailed to you, and the prospect gets an automatic branded confirmation.

## Go live on Vercel (free, about 15 minutes)

1. **Create a Gmail App Password** (needed so the site can send email from your Gmail)
   - Turn on 2-Step Verification: https://myaccount.google.com/security
   - Create an App Password: https://myaccount.google.com/apppasswords (name it "vleads website")
   - Copy the 16-character password.
2. **Put the code on GitHub**: create a new private repository and upload this folder (or `git push`).
3. **Import into Vercel**: https://vercel.com/new, choose the repository and keep the defaults.
4. **Add environment variables** in Vercel (Project, Settings, Environment Variables):

   | Name | Value |
   |---|---|
   | `NEXT_PUBLIC_SITE_URL` | `https://www.yourdomain.com` (no trailing slash) |
   | `SMTP_USER` | `bvijay2202@gmail.com` |
   | `SMTP_PASS` | the App Password from step 1 |
   | `CONTACT_TO` | `bvijay2202@gmail.com` |

   The optional ones are listed in `.env.example`: a booking link, GA4, Meta Pixel, and Search Console/Bing verification.
5. **Deploy**, then add your domain under Project, Settings, Domains.
6. **Test**: submit the contact form on the live site. You should receive the lead, and the email you entered should receive the confirmation.

## After launch
- Google Search Console: verify the domain and submit `/sitemap.xml`
- Bing Webmaster Tools: import from Search Console (Bing feeds ChatGPT search and Copilot)
- Check structured data: https://search.google.com/test/rich-results
- Create a Google Business Profile (service-area business, Bengaluru) with the same name, phone and website
- Add real case studies and client quotes as you get them. Never add review stars without real reviews.

## Run locally
```
npm install
cp .env.example .env.local   # then fill in values
npm run dev                  # http://localhost:3000
```
Without SMTP settings, local form submissions are printed to the terminal instead of emailed.

## Where to edit things
- Business details (name, phone, email, hours): `lib/site.ts`
- Service page content (7 pages are generated from this file): `lib/services.ts`
- FAQs: `lib/faqs.ts`
- Colours and styling: `app/globals.css`
- Logo files for print and social: `public/brand/`

## Hosting elsewhere
Any Node.js host works (Hostinger VPS, Railway, Render): `npm install && npm run build && npm start`. Shared PHP-only hosting will not run the email back end.
