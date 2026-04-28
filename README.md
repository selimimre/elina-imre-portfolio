# Elina Imre — Portfolio Website

Senior graphic designer portfolio. Built with Next.js 14, Tailwind CSS, and next-intl.

---

## Development

```bash
npm install
npm run dev       # http://localhost:3000
```

---

## Environment Variables

Copy `.env.example` to `.env.local` and fill in:

```env
RESEND_API_KEY=re_xxxxxxxxxxxx      # From resend.com (free tier)
CONTACT_TO_EMAIL=your@email.com     # Where contact form leads are sent
CONTACT_FROM_NAME=elinaimre.com     # Sender label in inbox
```

---

## Deployment to Vercel (Recommended)

### First deploy (preview)
1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import your GitHub repo
3. Vercel auto-detects Next.js — just click **Deploy**
4. Add environment variables in Vercel project settings → Environment Variables

### Go live on elinaimre.com
1. In Vercel project settings → Domains → Add `www.elinaimre.com`
2. Update your DNS at your domain provider:
   - Add a **CNAME** record: `www` → `cname.vercel-dns.com`
   - Or use Vercel nameservers if your provider supports it
3. SSL certificate is automatic

---

## Setting Up Contact Form Emails (Resend)

1. Sign up free at [resend.com](https://resend.com)
2. Go to API Keys → Create API Key → copy it
3. Add to `.env.local` as `RESEND_API_KEY`
4. Set `CONTACT_TO_EMAIL` to the email that should receive lead notifications
5. *(Optional)* In Resend → Domains, add `elinaimre.com` to send from a branded address instead of `@resend.dev`

---

## Adding the Logo

Replace the placeholder monogram in [components/About.tsx](components/About.tsx) with an `<Image>` tag:

```tsx
import Image from 'next/image'
// Replace the placeholder div with:
<Image src="/logo.svg" alt="Elina Imre" width={120} height={40} />
```

Put the logo file in the `/public` folder.

---

## Adding a Profile Photo

In [components/About.tsx](components/About.tsx), find the comment `{/* Photo slot */}` and replace the placeholder with:

```tsx
import Image from 'next/image'
<Image
  src="/photo.jpg"
  alt="Elina Imre"
  fill
  className="object-cover object-top"
/>
```

Put the photo in the `/public` folder.

---

## Content Checklist

Items needed to fully populate the website:

### Priority 1 — Blocking
- [ ] Profile photo (JPG, min 600×800px, portrait orientation)
- [ ] Logo file (SVG preferred, also PNG at 2x)

### Priority 2 — High impact
- [ ] 4–6 portfolio images or mockups (can be cropped/blurred to hide client names)
- [ ] Testimonials (2–3 quotes, even without naming NDA-protected clients)
- [ ] Tools / software list (Adobe CC, Figma, etc.) — for the Services section

### Priority 3 — Nice to have
- [ ] Any pre-NDA freelance work that can be named
- [ ] Awards or recognition
- [ ] Professional headshot alternative (for different sections)
- [ ] OG image (1200×630px) for social sharing previews

---

## Languages

The site is fully translated in:
- 🇬🇧 English (default, no URL prefix)
- 🇹🇷 Turkish (`/tr`)
- 🇷🇺 Russian (`/ru`)
- 🇺🇦 Ukrainian (`/uk`)

Translation files: [`messages/`](messages/)

---

## SEO & GEO

- JSON-LD structured data (Person + ProfessionalService + WebSite schemas) in [components/StructuredData.tsx](components/StructuredData.tsx)
- Sitemap auto-generated at `/sitemap.xml`
- Robots.txt at `/robots.txt`
- Open Graph + Twitter card metadata in [app/layout.tsx](app/layout.tsx)

Planned improvements: FAQ section, richer entity content, GEO-optimized copy.
