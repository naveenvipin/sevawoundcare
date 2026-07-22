# Seva Wound Care — Website Launch Guide

**Seva Wound Care** (DBA) · a service of **Seva Health DFW PLLC** · sevawoundcare.com

15 pages, mobile-responsive, SEO-structured, ready to upload to any host.

---

## What changed in this version

- **New headline:** "Expert wound care, without leaving home."
- **Rebranded** throughout to Seva Wound Care, with Seva Health DFW PLLC in the footer, privacy, and legal contexts
- **Domain updated** to sevawoundcare.com in all canonical tags, schema, sitemap, and robots.txt
- **Emails updated** to referrals@ and contact@sevawoundcare.com
- **Burn wounds added** as a tenth wound type — full section on the wound care page, homepage card, referral form checkbox, FAQ entry, and schema
- **Fixed: "Refer a Patient" button contrast bug.** A CSS specificity collision was rendering dark text on the dark green button (1.59:1 contrast — effectively unreadable). Now white on green at 10.4:1. Verified on all 15 pages.
- **Fixed: hero logo distortion.** Stale width/height attributes were stretching the image.
- **Fixed: excess whitespace** above the hero eyebrow
- **Logo cleaned** — removed ~900 speck artifacts and dark halo pixels left over from the black background (see note at the end)
- **Back-to-top button** on every page, appears after 600px of scroll, respects reduced-motion
- **Home Health Agencies moved to first position** on Who We Serve and the homepage
- **Blog added** — index plus three complete draft articles
- **Testimonials section** with placeholder quotes
- **Google Reviews section** stubbed for when the GBP is live
- **Team section** on the About page with three clinician placeholders
- **Founder's letter** placeholder on the About page

---

## Before you go live: replace these placeholders

Global find-and-replace across all `.html` files.

| Find | Replace with |
|---|---|
| `(000) 000-0000` | Your real phone number |
| `+10000000000` | Same number, digits only — e.g. `+18175551234` |
| Referral fax `(000) 000-0000` | Your referral fax number |

**Content still needed:**
- **Founder's letter** (About page) — the highest-value writing on the site. Three or four paragraphs in your own voice about why you started this. Sign it, add a photo.
- **Clinician profiles** (About page) — three placeholders ready for photo, name, credentials, and bio. A clear phone headshot in good light against a plain wall beats stock photography.
- **Testimonials** (homepage) — three placeholders. Get **written permission** before publishing any patient quote.
- **Office hours** (Contact page) — currently says "business hours"
- **PDF referral form** — referrals page notes it's coming soon
- **Blog bylines** — posts credit "Seva Wound Care Clinical Team" and have a "Medically reviewed by [Name], [Credentials]" line. Fill both in.

---

## The blog drafts

Three complete articles, each with Article schema, meta description, and internal links:

1. **Why Won't My Wound Heal? 7 Common Reasons** — highest-volume patient search, top-of-funnel
2. **Bedsores in Assisted Living** — targets facility decision-makers
3. **Venous vs. Arterial Ulcers** — clinical depth, useful to home health nurses

Each opens with a yellow "Draft for review" banner. **Delete that banner before publishing.**

**These need clinical sign-off.** They're drafted accurately and hedged appropriately, but a credentialed clinician should review each one before it goes live — both for patient safety and because Google's health content standards reward named, credentialed authorship.

Seven more topics are listed on the blog index under "Coming next," ordered roughly by search volume.

---

## Wiring up the forms

The three forms (provider referral, self-referral, contact) are built and styled but **not connected** — they post to `#`. This is deliberate: form handling is where HIPAA risk lives.

The forms are designed PHI-free (contact info only, with visible notices telling users not to enter medical details), which lowers your risk considerably. Even so, use a HIPAA-capable processor with a signed BAA:

- Jotform HIPAA · Formstack Healthcare · IntakeQ · Hushmail Forms

Point each `<form>`'s `action` attribute at your processor's endpoint.

**Do not** wire these to plain Gmail, standard Mailchimp, or Google Forms.

---

## Hosting

1. **Upload** the whole folder. Any static host works: Netlify, Vercel, Cloudflare Pages, SiteGround, GoDaddy, AWS S3.
2. **SSL/HTTPS is mandatory** — required for HIPAA and for rankings. Most hosts provide it free.
3. **Point sevawoundcare.com** at the host; confirm both `www` and non-`www` resolve.
4. **Submit to Google Search Console** and Bing Webmaster Tools.
5. **Google Analytics 4** — configure to exclude tracking that could tie a visitor to a specific health condition page.

**Do not install a Meta/Facebook pixel.** Health-related pixel tracking has produced enforcement actions against providers.

---

## Google Reviews section

The homepage has a stubbed section ready for a live review feed. To activate:

1. Create the Google Business Profile as a **service-area business** centered on 76039. Hide the street address; list your top 20 cities. Category: Wound care center.
2. Collect reviews from patients and facility partners.
3. Drop in a review widget (Elfsight, Trustindex, or Google's own embed) where the stub sits.

**HIPAA caution when responding to reviews:** never confirm that someone was a patient, even in a friendly reply. "Thanks for trusting us with your care" is a disclosure. Keep responses generic: "Thank you for the feedback — please call us at [number] to discuss."

---

## Pages

| File | Purpose |
|---|---|
| `index.html` | Homepage |
| `wound-care.html` | All 10 wound types |
| `who-we-serve.html` | Home health → assisted living → patients at home |
| `about.html` | Seva meaning, founder's letter, mission/vision/culture, team |
| `blog/index.html` | Blog index + planned topics |
| `blog/*.html` | Three draft articles |
| `service-areas.html` | ~120 cities in four tiers, four counties |
| `insurance.html` | Medicare & Medicaid, billing, home health clarification |
| `referrals.html` | Provider + self-referral forms |
| `faq.html` | 15 questions with FAQ schema |
| `contact.html` | Contact methods, emergency guidance, form |
| `privacy.html` | **Draft only — needs an attorney** |
| `accessibility.html` | Accessibility statement |

---

## First 90 days

1. Google Business Profile + citations (Bing Places, Healthgrades, WebMD, Yelp) with identical name/address/phone
2. Print a one-page referral sheet mirroring the referrals page; visit the nearest 20 home health agencies, assisted living communities, discharge planners, podiatry and vascular practices
3. Replace all placeholders — especially the founder's letter and clinician photos
4. Collect testimonials and reviews
5. Publish the three blog drafts after clinical review; write the next few
6. Once referral data shows which cities actually produce volume, build individual city landing pages for those

---

## About the logo files

`assets/logo.png` and `assets/emblem.png` were extracted from the artwork you supplied, which had a flat black background rather than transparency. I removed the background and cleaned roughly 900 speck artifacts and dark halo pixels left behind at the edges.

**These are interim files.** When the PSD arrives, export fresh PNGs from the layers — they'll be cleaner than anything reconstructed from a flattened image, and you'll want proper exports for print and signage anyway.

The favicon is generated from the emblem. The artwork is highly detailed, so at 16×16 it reads as a colored shape rather than a distinct symbol. A simplified mark — just the teal figure and lotus core, without the mandala and stethoscope — would render much more crisply as a browser tab icon. Worth considering when the PSD is available.
