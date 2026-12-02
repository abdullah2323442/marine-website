# Marine services company website

A fast, accessible company site and installable web app for a marine services business. It is built with [Astro](https://astro.build) and TypeScript and outputs plain static files. It is hosted free on **GitHub Pages** with your own domain, and the same files work on any shared host.

- **31 pages:**
  - Home (16 sections plus the footer)
  - Services, plus a page for each of the 7 services
  - Industries
  - Projects, plus 4 case-study pages
  - Gallery
  - Quality and safety
  - Insights, plus 3 articles
  - Careers
  - Get a quote (multi-step)
  - Contact
  - Privacy, terms and cookie notice
  - 404, offline page and `/styleguide`
- **Mobile works like an app:** bottom tab bar, a "More" bottom sheet, an app bar that hides on scroll, install to home screen, offline support.
- **Dark and light themes**, view transitions between pages, WCAG 2.2 AA contrast tested automatically.

Docs: [design rationale](docs/design-rationale.md) · [tokens](docs/tokens.md) · [content to-do](docs/content-todo.md) · [test report](docs/test-report.md)

---

## 1. Setup

Needs **Node.js 22.23 or newer** (24 recommended).

```bash
npm install
npm run dev          # http://localhost:4321 (placeholder badges are visible in dev)
```

| Command | What it does |
|---|---|
| `npm run dev` | Optimises gallery photos, then starts the dev server |
| `npm run build` | Optimises gallery photos, then builds the site into `dist/` |
| `npm run preview` | Serves `dist/` to check the production build (service worker active) |
| `npm run typecheck` | TypeScript check of the site and the service worker |
| `npm test` | Unit tests (validation rules) and WCAG contrast tests for every colour pair |
| `npm run a11y` | After a build: axe-core on every page (mobile, desktop, light, dark), overflow check at 360px and Lighthouse. Uses your installed Chrome |
| `npm run gallery` | Optimises photos in `gallery-src/` (also runs inside dev and build) |
| `npm run icons` | Regenerates app icons and the share image after a logo change |
| `npm run map` | Regenerates the coverage map dots after changing the map region |

## 2. Deploy to GitHub Pages with your domain

1. Create a GitHub repository and push this folder to `main`.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**. Every push to `main` now type-checks, tests, builds and publishes the site (`.github/workflows/deploy.yml`). Pull requests are checked but not published.
Without a custom domain the site is published at `https://<username>.github.io/<repository>/`. The workflow detects this and adjusts links itself, and that preview address is hidden from search engines.

3. To use your own domain, put it in `public/CNAME` (for example `www.example.com`) **and** in `src/site.config.ts` → `url`. Also update `public/robots.txt`.
4. At your domain registrar:
   - `www`: add a **CNAME** record pointing to `<your-github-username>.github.io`.
   - The bare domain: add **A** records pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`.
5. In **Settings → Pages**, enter the custom domain, wait for the DNS check, then tick **Enforce HTTPS**.

### Or deploy to shared hosting

Run `npm run build` and upload the **contents** of `dist/` to `public_html/`. The included `.htaccess` adds HTTPS redirects, security headers (CSP, HSTS and others), caching and compression on Apache.

## 3. Edit content (no layout changes needed)

| What | File |
|---|---|
| Company name, phones, WhatsApp, emails, address, hours, numbers, form key | `src/site.config.ts` |
| Services (7) | `src/data/services.ts` |
| Industries / vessel types | `src/data/industries.ts` |
| Projects / case studies | `src/data/projects.ts` |
| Process, differentiators, FAQ, testimonials, certifications, ports, timeline, team, jobs | `src/data/company.ts` |
| Insights articles | `src/content/insights/*.md` (one Markdown file per article; file name = URL) |
| Interface wording (nav, buttons) | `src/i18n/en.ts` |
| Colours, type, spacing | `src/styles/tokens.css` (run `npm test` after changing colours) |

Every placeholder is listed in [docs/content-todo.md](docs/content-todo.md).

## 4. Forms (quote, contact, careers)

GitHub Pages has no server, so forms are emailed through **[Web3Forms](https://web3forms.com)**, which is free and filters spam:

1. Open web3forms.com, enter the inbox that should receive enquiries, and copy the access key.
2. Paste it into `web3formsAccessKey` in `src/site.config.ts` and push. The key is meant to be public.

Until a key is set, forms open the visitor's email app with the message filled in.

**Spam protection:**
- On the page: a hidden honeypot field and a time trap (bots that submit in under 3.5 seconds are ignored).
- On Web3Forms' side: server-side spam filtering. For extra protection, enable hCaptcha in the Web3Forms dashboard.

**The quote form:**
- Saves a draft on the device as you go and never loses data when sending fails.
- Offers WhatsApp as a fallback.
- After sending, gives the client a reference number and a button to send photos on WhatsApp. File upload needs Web3Forms' paid plan, so photos go via WhatsApp instead.

## 5. Update the gallery (non-technical)

Photos live in **`gallery-src/<category>/`**, where the categories are `repairs`, `dry-dock`, `engine-room`, `safety`, `supply` and `team`.

**To add photos on github.com:**
1. Open the repository, then go into `gallery-src` and the category folder.
2. Click **Add file → Upload files**, drag in the photos, and click **Commit changes**.
3. About two minutes later the site has rebuilt. Photos are automatically:
   - rotated upright and stripped of all metadata, including GPS location;
   - converted to AVIF and WebP in three sizes, with a blurred placeholder;
   - added to the gallery under the folder's category filter.

**Captions and alt text:**
- Open `gallery-src/gallery.json` on GitHub and click the pencil icon.
- Each photo has `"alt"` (what the photo shows, read by screen readers), `"caption"` and `"order"` (lower numbers show first).
- Set `"altReviewed": true` once you have written a real description. The build warns about any photo that still has an automatic description.
- New photos get an entry the next time the gallery script runs. On github.com that happens only inside the deploy build, so the file will not show the entry yet. Add it yourself by copying another entry and changing the file name (`category/filename.jpg`). Or ask a developer to run `npm run gallery` and commit the file.

**To remove a photo:** open it in `gallery-src`, choose **… → Delete file**, then commit.

The first eight photos also appear on the home page. Until the folders contain photos, the gallery shows temporary stock images.

**Admin access:** there is no admin password to manage, because GitHub accounts control who can change the gallery. Add the gallery editor as a repository collaborator (**Settings → Collaborators**). To revoke access, remove them there. Ask everyone with access to turn on two-factor authentication.

## 6. Languages (Arabic, Bengali)

Interface strings live in `src/i18n/en.ts`. Styles use logical CSS properties, so an Arabic version mirrors to right-to-left automatically. See the steps in `src/i18n/index.ts`.

## 7. Project layout

```
src/
  site.config.ts          company details and settings
  styles/                 tokens.css, base.css, components.css
  components/             Header (mega-menu), TabBar, MoreSheet, cards, DraftMarks, CoverageMap, GalleryGrid, Lightbox, Tabs, Faq, Field ...
  layouts/                Base (SEO, JSON-LD, PWA, theme), Legal
  pages/                  one file per route; [slug].astro templates for services, projects, insights
  data/                   services, industries, projects, company content, icons, stock photos, gallery
  content/insights/       articles (Markdown)
  scripts/                shell (header, sheet, theme, install), motion, quote flow, forms, lightbox, toast
  lib/                    JSON-LD schema builders, validation rules, insights loader
  i18n/                   interface strings and locale settings
  sw/sw.ts                service worker (compiled to /sw.js at build time)
scripts/                  gallery pipeline, audit, icon and map generators
tests/                    unit and contrast tests
gallery-src/              client gallery photos (by category)
public/                   CNAME, manifest, icons, .htaccess, robots.txt
docs/                     rationale, tokens, content to-do, test report
```
