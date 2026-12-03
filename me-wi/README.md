# me-wi

Reusable React component library. daisyUI v5 + Tailwind v4 base. TypeScript.

## Install

```bash
npm install me-wi
```

```tsx
import { Button } from 'me-wi';
import 'me-wi/style.css';
```

Next.js App Router: import `me-wi/style.css` in `app/layout.tsx`. Server components can render these. Interactive components need `"use client"` in your app, not in this package.

## Use

```tsx
<Button size="s" color="tertiary" theme="me-wi-dark" shadow>
  Save
</Button>
```

## Size

Every component takes `size`.

- `s` small
- `m` medium (default)
- `l` large
- custom: any CSS length string, or number (px). Example `size="2.5rem"`, `size={32}`.

## Color

Every component takes `color`. Tokens: `primary`, `secondary`, `accent`, `tertiary`, `neutral`, `info`, `success`, `warning`, `error`, `base-100`, `base-200`, `base-300`, `base-content`. Custom CSS color: `color="#0a7d3a"`, `color="oklch(55% 0.14 160)"`. Per-component overrides: `foreground`, `background`, `borderColor`.

## Theme

Set `data-theme` on a parent. Or per component `theme`. Built-in themes:

- `me-wi-light` (default)
- `me-wi-dark`
- `me-wi-flat` (flat. No shadow. No noise.)
- `flat` (alias of `me-wi-flat`.)
- `tertiary` accent token. Not a purple palette.

Custom daisyUI themes work. See daisyUI `@plugin "daisyui/theme"`. Override CSS vars like `--color-primary`, `--color-tertiary`, `--me-wi-font-sans`, `--me-wi-font-display`, `--me-wi-font-mono`.

## Variant

`variant`: `solid`, `outline`, `dash`, `ghost`, `soft`, `link`, `flat`. Maps to daisyUI. `flat` removes shadow.

## Shadow DOM

`shadow={true}` renders inside a shadow root. Compiled CSS is injected inside. `data-theme` is applied inside. The component theme is independent of the parent. No parent styles leak in. No global styles are added to `document`. Parent CSS variables can still inherit. Set `theme` to control.

```tsx
<Button shadow theme="me-wi-dark" size="l" color="tertiary">
  Independent
</Button>
```

## Responsive

Mobile and desktop variants. `Tabs mobile="bottom" desktop="tabs"`. `BottomNav mobileOnly`. `BottomNav`. `Menu mobileOrientation`. `Navbar responsive`. `Drawer responsive`. CSS uses standard breakpoints. No animation library.

## Components

Actions: `Button`, `ButtonGroup`, `Join`, `Dropdown`, `Swap`, `ThemeController`, `Link`.
Data: `Badge`, `Tag`, `Card`, `Avatar`, `AvatarGroup`, `Stat`, `Table`, `List`, `Kbd`, `Progress`, `RadialProgress`, `Loading`, `Spinner`, `Skeleton`, `Indicator`, `Tooltip`, `Carousel`, `ChatBubble`.
Navigation: `Navbar`, `Menu`, `MenuItem`, `Tabs`, `BottomNav`, `Breadcrumbs`, `Pagination`, `Steps`, `Footer`.
Layout: `Hero`, `Divider`, `Drawer`, `Modal`, `Toast`, `Alert`, `Accordion`, `Collapse`.
Input: `Input`, `Textarea`, `Select`, `Checkbox`, `Radio`, `Toggle`, `Range`, `Rating`, `Field`, `Label`, `Fieldset`, `FileInput`, `ColorInput`.

## Toast

`Toast` dismisses automatically after 5 seconds by default. Set `duration` in milliseconds to change the delay, or `duration={0}` to disable automatic dismissal. When provided, `onClose` is called when the toast closes.

## No banned styles

This library does not use any of the following. No way to enable them.

Fonts: not Inter, Roboto, Open Sans, plain system-ui, Space Grotesk, Poppins, DM Sans, Plus Jakarta Sans, Montserrat, Geist, JetBrains Mono, Fira Code, Playfair Display. Fonts are `IBM Plex Sans`, `IBM Plex Serif`, `IBM Plex Mono`, overridable. Not flat typography. Real pairing + scale. Fonts are not bundled. Provide them. Example: `npm i @fontsource/ibm-plex-sans @fontsource/ibm-plex-serif @fontsource/ibm-plex-mono`.

Colors: no indigo or violet primary. No `#6366f1`, `#8b5cf6`, Tailwind indigo-500, violet-600. No purple-to-blue or purple-to-pink gradients. No gradient headline. No gradient button. Not dark-by-default slate-900, zinc-950, `#0f172a` + neon accent. Light is not plain white + gray-50 + gray-600. Not Tailwind-only palette. Custom tokens + considered palette. Warm neutrals. Non-purple primary. `tertiary` accent. Light default, not dark.

Patterns: no pulsing dot. No "Available for work" pill. No stat-counter hero. No "Hi, I'm [Name]". No forced two-button hero. No icon-in-tinted-square. No hover lift. No hover scaling. No glassmorphism. No backdrop-blur. No gradient blobs. No glow orbs. No dot grids. No forced centered symmetric layout. No eyebrow + heading + 3-col grid pattern. No scroll reveal. No staggered reveal. No Framer Motion. No pill-chip skills. No percentage skill bars. No "passionate", "crafting", "seamless", "Let's build something together". No em-dash-everywhere. No banned copy. `Hero` does not add any banned element. `Card` has no icon tile, no lift. `flat` and `me-wi-flat` kill shadow on me-wi classes. No `lucide` dependency. Note: me-wi uses daisyUI as base. Shipped `style.css` is the daisyUI build. daisyUI emits some effects (hover shadow, `@keyframes`, `.aura`, `.skeleton`, `.radial-progress`, `.progress`, `.select`, scroll-timeline). me-wi adds no banned style. `className`, `style`, `background`, `heroBackground`, `extraCss`, and custom themes can still add banned styles. `Progress` defaults `value` to 0. me-wi does not select indeterminate mode.

## Test

```bash
npm test
```

Vitest + jsdom + Testing Library. Each component is testable. Shadow DOM is testable.

## Build

```bash
npm run build
```

Outputs `dist`. `dist/style.css`. `dist/style.css` is also injected into shadow roots.
