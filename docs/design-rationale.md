# Design rationale

## Concept: precision at sea

The site should read like a port at blue hour: deep navy water, cold steel, and one warm signal light. The audience is ship superintendents, technical managers, masters and agents. They are busy, technical buyers who need answers to three questions fast: *can you do it, where, and how soon?* Every section answers one of those, and the call and quote actions are never more than a thumb away.

Ship-specific details give the site its identity, so it doesn't look like a generic corporate template:

- **Draft marks** (the numerals painted up a ship's hull) for the "work in numbers" section. The waterline rises as you scroll to it, and the numbers count up as the water reaches them. This is the one memorable moment on the page; everything around it stays quiet.
- **The Plimsoll line** (load-line mark) as the placeholder logo and as an orange rule under every inner-page header.
- **Chart and blueprint lines** (graticule, rhumb lines, hairline grids) as texture only, in the hero, the coverage map and CTA bands. They are never content.

## Mood

Calm, confident, precise, a little cinematic. Large editorial headlines over full-bleed photography, generous whitespace, thin hairlines and very little ornament. Motion is slow and deliberate, like a ship, never bouncy.

## Palette

Navy, steel and white carry the page. Signal orange (`#FF6B1A`, the colour of lifebuoys and survival craft) is the only accent and is reserved for actions: Get a Quote, Call, Send.

White text on that orange measures 2.85:1, which fails WCAG AA. So orange buttons carry **navy-950 text (6.9:1)**, like real safety signage. Orange used as text on light surfaces darkens to `accent-ink #B83D0B` (5.6:1 on white, 4.8:1 on steel-100). All pairs are checked by `npm test` (see `tests/contrast.test.ts`).

Sections alternate light (white / steel-100) and dark (navy-900 / 950) to create rhythm down a long page. Dark mode keeps the same rhythm but shifts the light surfaces to navy-900/800.

## Type

- **Newsreader** (variable, optical sizes) for display and section titles. It is a sturdy editorial serif that stays crisp at 80px and keeps its texture at 20px. It feels like a ship's documentation rather than a fashion magazine, and it is less over-used than Playfair or Fraunces.
- **Archivo** (variable, with a width axis) for UI and body. It is an engineering grotesque with real character. Its condensed width (62%) at 800 weight draws the draft-mark numerals, so the numbers section needs no third family.

Two families, four font files in total (Latin subsets), self-hosted, `font-display: swap`. Fluid scale with `clamp()`, 1.25 ratio, body measure 60 to 72 characters.

## Mobile is the primary product

On phones the site behaves like an installed app:

- A **bottom tab bar** (Home, Services, raised orange Quote, Gallery, More) sits in the thumb zone and respects the iPhone home-indicator safe area.
- **More** opens a draggable bottom sheet.
- A compact **top app bar** hides when you scroll down and comes back when you scroll up. Inner pages show a back chevron and the page title.
- The WhatsApp button floats above the tab bar and shrinks to an icon while scrolling.
- Card rails (process, projects, testimonials) use horizontal scroll-snap instead of stacking into very long columns.
- The site installs as a PWA and has a designed offline page.

On desktop (1024px and up) the bottom bar disappears and the layout expands: a header that turns from transparent to solid over the hero, a Services mega-menu, an orange Get a Quote button, wider grids, and hover affordances (card lift, magnetic primary buttons, cursor spotlight on dark bands). These hover effects are never needed to use the site.
