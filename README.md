# Mentique website

Static website for **Mentique: Job Placement & Personal Career Mentorship Program**.
There's no build step or framework. Open `index.html` in a browser, or upload the folder to any static host.
The only server-side piece needed is an endpoint to receive booking-form submissions (see below).

## Folder structure

```
Mentique-Website/
├── index.html                 Main website: all page markup, SEO meta tags and structured data (JSON-LD)
├── assets/
│   ├── css/style.css          All styles (design tokens at the top in :root)
│   ├── js/main.js             All behaviour (router, theme, forms, FAQ, dropdowns, 3D)
│   └── img/                   logo-dark.png, logo-light.png, logo-mark.png, favicon.png
└── README.md
```

## How it works

- **Pages:** it's a single-page site with 11 "pages", switched by URL hash:
  `#home`, `#services`, `#process` (shown as "How it works"), `#ai` (AI Interview Helper), `#stories`, `#join`, `#faq`, `#contact`, `#book`,
  plus `#privacy` (Privacy Policy) and `#terms` (Terms & Conditions), linked from the footer and the booking form.
  Each page is a `<div class="page" data-page="...">` in `index.html`.
  Any element with `data-to="pagename"` goes to that page, or to a section id inside a page.
- **Themes:** light and dark. By default it follows the visitor's system setting. The toggle in the top bar
  sets `data-theme` on `<html>` and remembers the choice in `localStorage`. All colours are CSS variables in `style.css`.
- **3D:**
  - **Library:** the home hero visual and the How it works journey use **three.js r128**, loaded from cdnjs
    (`https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js`). If WebGL is unavailable, the page still works.
  - **Where the hero code is:** search `main.js` for `/* ---- hero:`.
- **Fonts:** Geist and Geist Mono, from Google Fonts.
- **Booking form:**
  - **Fields:**
    - Required (marked *): Full name, Mobile number and "I am a".
    - Name accepts letters and spaces only, max 50 characters.
    - Mobile has a fixed +91 and accepts exactly 10 digits, starting 6–9.
    - "Interested in" is optional.
  - **On Submit:** the form sends a JSON `POST` to `FORM_ENDPOINT` (set near the top of the booking-form code in `main.js`) with:
    `name`, `mobile` (e.g. `+919876543210`), `profile`, `interested_in`, `best_time`, `note`, `page`, `submitted_at`.
    On a 2xx response the form clears and a short "Thank you … we'll contact you soon" toast appears.
    On error, the details stay filled in and a "Couldn't submit" toast appears.
  - **Until `FORM_ENDPOINT` is set, submissions are not saved anywhere.** They're only logged to the browser console.

## Before going live: update these

| What | Where |
|---|---|
| **Booking form backend URL (required, or leads are lost)** | `assets/js/main.js`, set `var FORM_ENDPOINT="https://…"` |
| AI Interview Helper text (headings, features, steps) | `assets/js/main.js`, the `AI_CONTENT` object. Keep the paid-promotion label (`teaser_label`, currently "Featured app · Collab"), as ASCI guidelines in India expect paid placements to be disclosed |
| **WhatsApp job-updates channel link.** Until it's set, the "Join channel" buttons open a WhatsApp chat asking to be added | `assets/js/main.js`, set `var WA_CHANNEL="https://whatsapp.com/channel/…"` |
| **AI Interview Helper app link.** Until it's set, "Get access" opens a WhatsApp chat asking for access | `assets/js/main.js`, set `AI_APP_URL` (same line as `WA_CHANNEL`) |
| Privacy Policy and Terms & Conditions: have them reviewed by a lawyer, and make sure the job-guarantee wording matches your enrolment agreement | `index.html`, search `pg-privacy` and `pg-terms` |
| Instagram & LinkedIn links (they currently point to the platforms' home pages) | `index.html`, search `instagram.com/` and `linkedin.com/` |
| Phone / WhatsApp number `9960625674` | `index.html` and `assets/js/main.js` |
| Email `connect.mentique@gmail.com` | `index.html` |
| "20+ Students placed" figure: confirm it is accurate | `index.html`, search `data-count="20"` |
| "100% job guarantee" wording: make sure your terms back it up, and explain them in the FAQ | `index.html`, search `guarantee` |
| Real testimonials (cards are placeholders until entries exist) | `assets/js/main.js`, the `STORIES` array (the format is in the comment above it) |
| Program fees answer | `index.html`, FAQ item about fees, and the matching FAQPage JSON-LD near the footer |
| City / location for local SEO | Meta description, title and the Organization JSON-LD (`address`) |
| Social share image | Add `<meta property="og:image" content="https://your-domain/…">` in `<head>` |
| Canonical URL | Add `<link rel="canonical" href="https://your-domain/">` in `<head>` |

## SEO notes

- **Where the SEO data is:**
  - **Meta tags:** description, keywords, Open Graph and Twitter tags are in `<head>`.
  - **Structured data:** `Organization`/`EducationalOrganization` and `FAQPage` JSON-LD sit just above the footer.
- **Hash routing:** pages are switched by URL hash, so search engines mostly index the content as one page.
  - **For better per-page ranking:** split each `data-page` block into its own HTML file (`services.html`, `faq.html`, …),
    give each its own `<title>` and meta description, and reuse the same CSS/JS.
  - **Then:** add `sitemap.xml` and `robots.txt`.

## Deploying

Upload the whole folder to any static host (Netlify, Vercel, GitHub Pages, Hostinger, cPanel `public_html`, etc.)
and point the domain at it. HTTPS is recommended.
