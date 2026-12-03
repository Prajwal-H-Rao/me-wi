# me-wi

Reusable React component library. daisyUI v5 + Tailwind v4 base. TypeScript.

## Install

```bash
npm install @prajwalrao/me-wi@2.0.1
```

```tsx
import { Button } from '@prajwalrao/me-wi';
import '@prajwalrao/me-wi/style.css';
```

Next.js App Router: import `@prajwalrao/me-wi/style.css` in `app/layout.tsx`. Server components can render these. Interactive components need `"use client"` in your app, not in this package.

## 2.0 migration

Shadow DOM rendering has been removed. Components no longer accept the `shadow` prop, and the `ShadowRoot` and `MaybeShadow` exports are no longer available. Remove those props and use standard CSS and `theme`/`data-theme` styling instead.

## Use

```tsx
<Button size="s" color="tertiary" theme="me-wi-dark">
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

## Responsive

Mobile and desktop variants. `Tabs mobile="bottom" desktop="tabs"`. `BottomNav mobileOnly`. `BottomNav`. `Menu mobileOrientation`. `Navbar responsive`. `Drawer responsive`. CSS uses standard breakpoints. No animation library.

## Components and usage

Import components from `@prajwalrao/me-wi` and the stylesheet from `@prajwalrao/me-wi/style.css`.
Stateful examples assume the matching state value and setter are defined in the containing component.

### Actions

- **Button** — `<Button color="primary">Save</Button>`
- **ButtonGroup** — `<ButtonGroup><Button>Back</Button><Button>Next</Button></ButtonGroup>`
- **Join** — `<Join><Input placeholder="Search" /><Button>Go</Button></Join>`
- **Dropdown** — `<Dropdown trigger={<Button>Open</Button>}><Menu><MenuItem>Settings</MenuItem></Menu></Dropdown>`
- **Swap** — `<Swap on="On" off="Off" active={isOn} onChange={setIsOn} />`
- **ThemeController** — `<ThemeController theme="me-wi-light" onChange={(theme) => console.log(theme)} />`
- **Link** — `<Link href="/docs">Documentation</Link>`

### Data display

- **Badge** — `<Badge color="success">New</Badge>`
- **Tag** — `<Tag color="primary">React</Tag>`
- **Card** — `<Card title="Summary">Your content</Card>`
- **Avatar** — `<Avatar alt="Jane Doe">JD</Avatar>`
- **AvatarGroup** — `<AvatarGroup><Avatar>JD</Avatar><Avatar>AB</Avatar></AvatarGroup>`
- **Stat** — `<Stat title="Users" value="2,543" />`
- **Table** — `<Table columns={[{ key: 'name', header: 'Name' }]} rows={[{ name: 'Jane' }]} />`
- **List** — `<List><li>First item</li><li>Second item</li></List>`
- **Kbd** — `<Kbd>Ctrl</Kbd>`
- **Progress** — `<Progress value={65} />`
- **RadialProgress** — `<RadialProgress value={75} />`
- **Loading** — `<Loading kind="spinner" />`
- **Spinner** — `<Spinner color="primary" />`
- **Skeleton** — `<Skeleton width="100px" height="20px" />`
- **Indicator** — `<Indicator item={<Badge>New</Badge>}><Button>Inbox</Button></Indicator>`
- **Tooltip** — `<Tooltip content="More information"><Button>Help</Button></Tooltip>`
- **Carousel** — `<Carousel><CarouselItem>Slide one</CarouselItem></Carousel>`
- **CarouselItem** — `<CarouselItem>Slide one</CarouselItem>` (use inside `Carousel`)
- **ChatBubble** — `<ChatBubble side="start" author="Jane">Hello!</ChatBubble>`

### Navigation

- **Navbar** — `<Navbar start={<strong>Brand</strong>} />`
- **Menu** — `<Menu><MenuItem>Home</MenuItem></Menu>`
- **MenuItem** — `<MenuItem active>Home</MenuItem>` (use inside `Menu`)
- **Tabs** — `<Tabs items={[{ value: 'overview', label: 'Overview', content: <p>Overview content</p> }]} value={activeTab} onChange={setActiveTab} />`
- **BottomNav** — `<BottomNav items={[{ value: 'home', label: 'Home' }]} value={activePage} onChange={setActivePage} />`
- **Breadcrumbs** — `<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Current', current: true }]} />`
- **Pagination** — `<Pagination page={1} total={10} onChange={(page) => console.log(page)} />`
- **Steps** — `<Steps items={[{ label: 'Account' }, { label: 'Review' }]} />`
- **Footer** — `<Footer>Copyright 2026</Footer>`

### Layout

- **Hero** — `<Hero title="Welcome" subtitle="Build with me-wi" />`
- **Divider** — `<Divider>or</Divider>`
- **Drawer** — `<Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} side={<p>Drawer content</p>} />`
- **Modal** — `<Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Confirm">Are you sure?</Modal>`
- **Toast** — `<Toast open duration={3000}>Saved</Toast>`
- **Alert** — `<Alert color="success">Saved successfully.</Alert>`
- **Accordion** — `<Accordion items={[{ title: 'Details', content: <p>More information</p> }]} />`
- **Collapse** — `<Collapse title="Details">More information</Collapse>`

### Inputs

- **Input** — `<Input placeholder="Your name" />`
- **Textarea** — `<Textarea placeholder="Write a message" rows={3} />`
- **Select** — `<Select options={[{ value: 'a', label: 'Option A' }]} />`
- **Checkbox** — `<Checkbox label="Subscribe" />`
- **Radio** — `<Radio name="plan" value="basic" label="Basic" />`
- **Toggle** — `<Toggle label="Enabled" />`
- **Range** — `<Range min={0} max={100} defaultValue={50} />`
- **Rating** — `<Rating value={3} onChange={(value) => console.log(value)} />`
- **Field** — `<Field label="Email"><Input type="email" /></Field>`
- **Label** — `<Label htmlFor="email">Email</Label>`
- **Fieldset** — `<Fieldset legend="Account"><Input name="email" /></Fieldset>`
- **FileInput** — `<FileInput />`
- **ColorInput** — `<ColorInput />`

## Toast

`Toast` dismisses automatically after 5 seconds by default. Set `duration` in milliseconds to change the delay, or `duration={0}` to disable automatic dismissal. When provided, `onClose` is called when the toast closes.

## No banned styles

This library does not use any of the following. No way to enable them.

Fonts: not Inter, Roboto, Open Sans, plain system-ui, Space Grotesk, Poppins, DM Sans, Plus Jakarta Sans, Montserrat, Geist, JetBrains Mono, Fira Code, Playfair Display. Fonts are `IBM Plex Sans`, `IBM Plex Serif`, `IBM Plex Mono`, overridable. Not flat typography. Real pairing + scale. Fonts are not bundled. Provide them. Example: `npm i @fontsource/ibm-plex-sans @fontsource/ibm-plex-serif @fontsource/ibm-plex-mono`.

Colors: no indigo or violet primary. No `#6366f1`, `#8b5cf6`, Tailwind indigo-500, violet-600. No purple-to-blue or purple-to-pink gradients. No gradient headline. No gradient button. Not dark-by-default slate-900, zinc-950, `#0f172a` + neon accent. Light is not plain white + gray-50 + gray-600. Not Tailwind-only palette. Custom tokens + considered palette. Warm neutrals. Non-purple primary. `tertiary` accent. Light default, not dark.

Patterns: no pulsing dot. No "Available for work" pill. No stat-counter hero. No "Hi, I'm [Name]". No forced two-button hero. No icon-in-tinted-square. No hover lift. No hover scaling. No glassmorphism. No backdrop-blur. No gradient blobs. No glow orbs. No dot grids. No forced centered symmetric layout. No eyebrow + heading + 3-col grid pattern. No scroll reveal. No staggered reveal. No Framer Motion. No pill-chip skills. No percentage skill bars. No "passionate", "crafting", "seamless", "Let's build something together". No em-dash-everywhere. No banned copy. `Hero` does not add any banned element. `Card` has no icon tile, no lift. `flat` and `me-wi-flat` kill shadow on me-wi classes. No `lucide` dependency. Note: me-wi uses daisyUI as base. Shipped `style.css` is the daisyUI build. daisyUI emits some effects (hover shadow, `@keyframes`, `.aura`, `.skeleton`, `.radial-progress`, `.progress`, `.select`, scroll-timeline). me-wi adds no banned style. `className`, `style`, `background`, `heroBackground`, and custom themes can still add banned styles. `Progress` defaults `value` to 0. me-wi does not select indeterminate mode.

## Test

```bash
npm test
```

Vitest + jsdom + Testing Library. Each component is testable.

## Build

```bash
npm run build
```

Outputs `dist`, including `dist/style.css`.
