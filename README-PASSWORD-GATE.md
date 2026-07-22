# Password Gate — Soft Launch Mode

The site is currently in **soft launch mode**. Visitors must enter a passphrase before seeing anything.

**Current passphrase:** `seva2026`

Not case-sensitive; surrounding spaces are ignored. Once entered correctly, that device stays unlocked for **30 days** and won't be asked again — on any page.

---

## Read this first: what this protects, and what it doesn't

This is a **soft-launch curtain, not security.**

The passphrase check runs in JavaScript in the browser, which means the code is visible to anyone who opens developer tools. A determined person can bypass it in under a minute.

**It's good for:** keeping casual visitors, competitors, and search engines from browsing an unfinished site with placeholder text.

**It is not suitable for:** anything confidential. Never put patient information, unreleased business details, or anything sensitive behind this gate. If you need real protection, use server-side HTTP Basic Auth — most hosts (Netlify, Cloudflare Pages, cPanel) offer it in a few clicks, and it's genuinely enforced.

---

## Also active during soft launch

Two additional protections were added alongside the gate:

1. **`<meta name="robots" content="noindex, nofollow">`** on all 15 pages — tells search engines not to index the site.
2. **`robots.txt` set to `Disallow: /`** — blocks crawlers entirely.

Both must be reversed at public launch, or the site will never appear in Google. Instructions below.

---

## Changing the passphrase

The passphrase is stored as a hash, not plain text. To change it:

**Step 1 — generate the hash.** Open any browser's developer console (F12) and paste:

```javascript
function hash(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = (h + ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24))) >>> 0;
  }
  return "0x" + h.toString(16).padStart(8, "0");
}
hash("your-new-passphrase-here");
```

Use lowercase, no leading or trailing spaces.

**Step 2 — update the file.** Open `assets/gate.js` and replace the hash on this line:

```javascript
var PASS_HASH = "0xc9ea2a5a";
```

**Step 3 — force everyone to re-enter.** Change the storage key on the following line so previously-unlocked devices are prompted again:

```javascript
var STORAGE_KEY = "swc_access_v1";   →   "swc_access_v2"
```

Two hashes already generated, if useful:

| Passphrase | Hash |
|---|---|
| `seva2026` | `0xc9ea2a5a` |
| `sevawound` | `0x18769fa3` |
| `preview2026` | `0x9e596751` |

---

## Adjusting how long devices stay unlocked

In `assets/gate.js`:

```javascript
var DAYS_VALID = 30;
```

Set to `1` for a single day, or `365` for effectively permanent.

---

## Going fully public — the removal checklist

Four steps. Missing any of them means the site stays invisible to Google.

**1. Remove the gate scripts.** In every `.html` file, delete these three lines from the `<head>`:

```html
<link rel="stylesheet" href="assets/gate.css">
<script>window.SWC_GATE_ASSET_PREFIX="";</script>
<script src="assets/gate.js"></script>
```

In the four files inside `blog/`, the paths read `../assets/...` — same lines, delete them too.

**2. Remove the noindex tags.** In every `.html` file, delete:

```html
<!-- SOFT LAUNCH: remove this noindex line when going public -->
<meta name="robots" content="noindex, nofollow">
```

**3. Restore robots.txt.** Delete the current `robots.txt` and rename `robots-PUBLIC-LAUNCH.txt` to `robots.txt`.

**4. Delete the gate files:** `assets/gate.js` and `assets/gate.css`.

Then submit the site to Google Search Console.

**Quick verification:** view source on your live homepage and search for "noindex" and "gate.js". Both should return nothing.

---

## Sharing access

Give the passphrase to whoever needs a look — your clinicians, a designer, referral partners you want early feedback from. They enter it once and won't be asked again for 30 days.

If someone reports being locked out repeatedly, they're likely in private/incognito mode, which discards the stored unlock when the window closes.

---

## Testing note

The gate works from a local file, so you can verify it before uploading — open `index.html`, confirm you're prompted, enter `seva2026`, and check that navigating to other pages doesn't prompt again.

To reset your own device and test the gate fresh: open developer tools, go to Application → Local Storage, and delete the `swc_access_v1` entry. Or just use a private browsing window.
