# Google Tag Manager — Setup & HIPAA Configuration

**Container:** `GTM-PQCQWKZN`
**Status:** Installed on all 15 pages, verified loading.

---

## What was installed

Two snippets on every page:

1. **Head snippet** — the GTM container loader, placed immediately after `<meta charset>` so it loads early.
2. **Body noscript snippet** — fallback for visitors with JavaScript disabled.

Plus a **privacy guard** that runs before GTM loads. See below.

---

## The privacy guard, and why it's there

```javascript
window.dataLayer.push({
  page_path: location.pathname,
  page_location: location.origin + location.pathname
});
```

This pushes a URL **without the fragment** into the dataLayer before GTM initializes.

Here's the problem it solves. Your wound-type sections use anchors: `/wound-care.html#diabetic`, `#pressure`, `#arterial`. If a visitor clicks through to one and analytics captures the full URL alongside their IP address and cookie ID, you have a record that says *this specific device looked at diabetic wound information*. Combined with an IP, that can meet the definition of PHI — even though the person never typed their name.

Configure your GA4 tag in GTM to use these `page_path` and `page_location` variables rather than the built-in Page URL variable, and condition-specific fragments never reach Google.

**Verified working:** loading `/wound-care.html#diabetic` sends `page_location` as `/wound-care.html` with no fragment.

---

## Critical: what you must NOT add to this container

This is a healthcare site. The following will create HIPAA exposure:

| Do not install | Why |
|---|---|
| **Meta / Facebook Pixel** | The specific technology behind multiple OCR enforcement actions against health providers. Do not install it. |
| **TikTok, LinkedIn, Twitter pixels** | Same category of risk. |
| **Google Ads remarketing** | Builds audiences from people who viewed condition-specific pages. |
| **Hotjar, FullStory, session recorders** | They capture form field contents — including anything typed into a referral form. |
| **Any chat widget without a BAA** | Visitors will type health details into chat. |

**Google will not sign a BAA covering Google Analytics or Google Tag Manager.** That's their stated position. So the rule is: nothing that could identify an individual may flow through this container.

---

## Recommended GA4 configuration

If you connect GA4 through this container:

1. **Turn off Google Signals.** Admin → Data Settings → Data Collection. It enables cross-device tracking tied to Google accounts.
2. **Do not set User-ID.** Never pass a patient identifier, email, or phone number.
3. **Set data retention to the minimum** — 2 months. Admin → Data Settings → Data Retention.
4. **Disable ad personalization.** Admin → Data Settings → Data Collection.
5. **Use the `page_path` variable** from the dataLayer, not the built-in Page URL.
6. **Turn off Enhanced Measurement's form interaction tracking.** It can capture form field data.

---

## Events worth tracking (all PHI-free)

These tell you what's working without touching health data:

- **Phone click** — trigger on clicks to `tel:` links. Your most important conversion.
- **Referral form view** — trigger on `/referrals.html` pageview.
- **Fax number view** — engagement from facility referrers.
- **Blog article reads** — scroll depth on `/blog/` pages.
- **Service area page views** — tells you which cities to build landing pages for.

Deliberately not on this list: anything that records *which wound type* a visitor read about, tied to a session.

---

## Testing before launch

1. In GTM, click **Preview** and enter your live URL.
2. Confirm the container fires on page load.
3. Load `/wound-care.html#diabetic` and check the dataLayer — `page_location` should show no `#diabetic`.
4. Click a phone number and confirm the event fires.
5. **Publish** the container. Nothing goes live until you do.

Note: GTM won't fully connect in Preview mode from a local `file://` path. Test after uploading to your host.

---

## One thing to add before you launch

You'll need a **cookie/analytics notice** on the site. Your privacy policy should state that you use analytics, what's collected, and that it isn't used to identify individuals. Texas doesn't currently require a cookie consent banner the way the EU does, but the disclosure belongs in your privacy policy — which still needs attorney review regardless.

---

## Bottom line

The container is installed correctly and the fragment-stripping guard is working. The remaining risk isn't in the installation; it's in what gets added to the container later. Before adding any new tag, ask: *could this associate an individual with a health condition?* If the answer isn't a clear no, don't add it.

Standard caveat: this reflects published OCR guidance as I understand it, but I'm not a lawyer. Have your HIPAA consultant or healthcare attorney review the analytics configuration alongside the privacy policy.
