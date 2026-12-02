# Content to-do: placeholders and open questions

Nothing on the site states a fact we have not been given. Every unknown is a clearly marked placeholder. In `npm run dev` each one shows a yellow **Placeholder** badge; the badges never appear in the production build.

Ask the client for each item below, then replace it in the file listed.

## 1. Open questions from the original brief

| # | Question | Where it goes |
|---|---|---|
| 1 | Company name, logo, brand colours | `src/site.config.ts` (`name`, `shortName`), `src/components/Logo.astro`, `public/favicon.svg`, then `npm run icons`; colours in `src/styles/tokens.css` |
| 2 | Final services list and the real About text | `src/data/services.ts`, `src/pages/about.astro`, home About teaser in `src/pages/index.astro` |
| 3 | Real contact details: office phone, 24/7 emergency line, WhatsApp, email, careers email, address, office hours, office coordinates, time zone | `src/site.config.ts` → `contact` |
| 4 | Real photos for the hero and gallery (see the shot list below) | `src/data/stock.ts`, `gallery-src/` |
| 5 | Hosting: decided as **GitHub Pages** (static, free, HTTPS). No server is needed | Nothing to change |
| 6 | Domain name | `public/CNAME`, `src/site.config.ts` → `url`, `public/robots.txt` |
| 7 | Who edits the gallery, and how technical they are | The GitHub upload method needs no coding (see README). If they cannot use GitHub, see the options in README → Gallery |
| 8 | Languages: English only, or also Bengali/Arabic? | Structure is ready: `src/i18n/` (see `src/i18n/index.ts` for steps) |

## 2. Placeholders by file

### `src/site.config.ts`
- `name: "[Company Name]"`, `shortName`, `founded: "[Year]"`
- All phone numbers (`+000 0000 0000`, `+000 0000 0001`), WhatsApp `00000000000`, emails
- `address` (`[Street address]`, `[City]`, `[Country]`), `geo` (0, 0), `hours`, `timeZone`
- `web3formsAccessKey`: empty means forms fall back to the visitor's email app. Create a free key at web3forms.com
- `companyProfilePdf`: add the PDF to `/public` and set the path to enable the download button
- `social.linkedin`, `social.facebook`
- `numbers`: all six figures (120+ clients, 10+ years, 500+ vessels, 12 ports, 900+ jobs, 2h response) are **examples**

### `src/data/company.ts`
- `differentiators`: confirm each claim; fill `[n] ports` and the safety statistic
- `faqs`: first answer needs the list of ports
- `testimonials`: three placeholder quotes. Use only real quotes with the person's permission
- `certifications`: four placeholders. **List only certificates the company actually holds**, with issuer and scope
- `trustLogos`: currently 8 **sample logos from logoipsum.com** (free placeholder logos made for mockups) in `/public/logos/sample-*.svg`. Replace with real client and class-society logos (SVG preferred) only with their permission, and delete the samples
- `ports`: six placeholder ports. Coordinates are real hubs, used only so the map can be reviewed
- `timeline`, `team`, `jobs`: all placeholders (empty `jobs` shows a "no open roles" state)

### `src/data/projects.ts`
- All four case studies are **samples** describing typical jobs. Replace each with a real job (owner's permission), including port, year, duration and outcome, plus before and after photos

### `src/data/services.ts`
- Wording of all seven services; the safety FAQ asks which maker approvals the company holds
- `serviceSchema` `areaServed` in `src/lib/schema.ts`

### `src/content/insights/*.md`
- Three sample articles written as practical guides. The client should review them and add or replace with their own. The lifesaving article has a TODO about approvals

### Legal pages: `src/pages/privacy.astro`, `terms.astro`, `cookies.astro`
- Templates with `[date]`, `[period]`, `[country]` and the applicable data-protection law. **Needs review by a lawyer**

### `src/pages/quality-safety.astro`
- HSEQ policy text and the signatory `[Name], Managing Director, [Date]`

## 3. Photo shot list for the client

Photos in landscape orientation, at least 2400px wide for heroes and 1600px for everything else. Phone photos are fine if sharp and well lit. Avoid other companies' logos or ship names that the owner has not approved.

| Shot | Use | Notes |
|---|---|---|
| Hero wide | Home hero | Port or vessel at dusk or blue hour, plenty of sky or water on the left for the headline |
| Hero detail | Service and About heroes | Hull, propeller, engine room or welding close-up |
| Team | About, Careers | 3 to 6 people in PPE on deck or at the workshop, faces visible, signed consent |
| Work in progress | Gallery, service cards | Welding, pipe fitting, engine overhaul, survey with gauge, stores delivery |
| Completed jobs | Projects (before and after) | Same angle before and after, if possible |
| Port and dock | Industries, coverage | Your home port, the workshop, the launch used at anchorages |
| Safety | Quality and safety page | Lifeboats, liferafts, firefighting equipment being serviced |
| Leadership portraits | About → Leadership | Square, plain background |

## 4. Placeholder imagery currently used

All photos are free Unsplash images loaded from Unsplash's CDN (`src/data/stock.ts`, `src/data/services.ts`, `src/data/industries.ts`, `src/data/projects.ts`). They set the mood for review only and should all be replaced. The placeholder logo is the Plimsoll (load line) mark. The trust bar uses sample logos from logoipsum.com.
