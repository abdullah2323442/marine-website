# Design tokens

Source of truth: `src/styles/tokens.css`. All values are CSS custom properties on `:root`, with dark-theme overrides under `[data-theme="dark"]`. Use logical properties (`margin-inline`, `padding-block`, `inset-inline-start`) so the site can be mirrored for Arabic (RTL) later.

## Colour

| Token | Value | Use |
|---|---|---|
| `--navy-950` | `#050B16` | Deepest surface, footer, text on orange |
| `--navy-900` | `#0A1628` | Dark sections, headings on light |
| `--navy-800` | `#10233F` | Raised dark surfaces, cards on dark |
| `--navy-600` | `#1D3B66` | Hover on dark, secondary dark |
| `--steel-300` | `#9FB3C8` | Body text on dark (8.4:1 on navy-900) |
| `--steel-100` | `#E6EDF5` | Alternate light surface |
| `--white` | `#FFFFFF` | Base light surface |
| `--accent` | `#FF6B1A` | Primary action fill (always with navy-950 text, 6.9:1) |
| `--accent-hover` | `#FF8A47` | Hover fill; also accent text on dark (7.8:1) |
| `--accent-pressed` | `#E85A0C` | Pressed fill |
| `--accent-tint` | `#FFF1E8` | Selected chip background on light |
| `--accent-ink` | `#B83D0B` | Orange **text** on light surfaces (5.6:1 on white, 4.8:1 on steel-100) |
| `--text` | `#0A1628` | Body text on light |
| `--text-muted` | `#4A5B70` | Secondary text (5.9:1 on steel-100) |
| `--success` | `#13804A` | Success text and icons |
| `--warn` | `#9A6100` | Warning text |
| `--error` | `#B42318` | Error text, invalid borders |

Semantic aliases used in components: `--surface`, `--surface-alt`, `--surface-raised`, `--surface-dark`, `--line`, `--line-strong`, `--fg`, `--fg-muted`, `--fg-on-dark`, `--fg-muted-on-dark`. These change with the theme; raw palette tokens do not.

## Type

| Token | Size | Use |
|---|---|---|
| `--t-xs` | 0.8125rem | Captions, badges |
| `--t-sm` | 0.9375rem | Meta, labels |
| `--t-base` | 1.0625rem (17px) | Body |
| `--t-md` | clamp(1.17rem → 1.33rem) | Lead text, card titles |
| `--t-lg` | clamp(1.4rem → 1.66rem) | H3 |
| `--t-xl` | clamp(1.75rem → 2.6rem) | H2 |
| `--t-2xl` | clamp(2.25rem → 3.6rem) | Page H1 |
| `--t-hero` | clamp(2.6rem → 5.6rem) | Home hero |

Families: `--font-display` (Newsreader Variable), `--font-body` (Archivo Variable). Display headings use `letter-spacing: -0.015em` and `line-height: 1.02–1.12`. Body measure: `--measure: 68ch`.

## Space (4px base, 8 steps)

`--s-1` 4px · `--s-2` 8px · `--s-3` 12px · `--s-4` 16px · `--s-5` 24px · `--s-6` 32px · `--s-7` 48px · `--s-8` 64px. Section padding: `--section` = clamp(4rem → 8rem).

## Radius

`--r-sm` 8px (inputs, chips, small images) · `--r-md` 14px (cards, media) · `--r-lg` 22px (sheets, feature panels) · `--r-pill` 999px (buttons, tags).

## Elevation (navy-tinted, never black)

`--e-1` hairline lift · `--e-2` cards · `--e-3` hover/raised · `--e-4` sheets, dialogs.

## Borders

`--line`: 1px at about 12% navy on light and 12% white on dark. `--line-strong`: about 24%.

## Motion

| Token | Value |
|---|---|
| `--d-fast` | 150ms (press, colour) |
| `--d-base` | 300ms (sheets, menus, cards) |
| `--d-slow` | 600ms (reveals) |
| `--ease` | `cubic-bezier(.2,.8,.2,1)` (standard) |
| `--ease-emph` | `cubic-bezier(.3,0,0,1)` (emphasised: sheets, waterline) |

Under `prefers-reduced-motion: reduce`, durations collapse to 0.01ms and the reveal, parallax, Ken Burns, marquee and carousel autoplay are disabled.

## Layout

`--page`: min(100% − 2.5rem, 1280px) content width. `--header-h` 76px desktop / 60px mobile app bar. `--tabbar-h` 64px + `env(safe-area-inset-bottom)`. Breakpoints: 640, 768, 1024 (desktop navigation), 1280.
