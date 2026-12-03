# Prajwal H Rao — Portfolio

A personal portfolio built with Next.js, TypeScript, and the published
[`@prajwalrao/me-wi`](https://www.npmjs.com/package/@prajwalrao/me-wi) component
library. The app customizes ME-WI through its theme props and CSS variables.
The long-form page uses a scroll-drawn S path, reduced-motion fallbacks, and a
project explorer that lazy-loads near the viewport with ME-WI loading UI.

## Development

```bash
npm install
npm run dev
```

## Checks

```bash
npm test
npm run lint
npm run build
```

## Structure

- `src/app` contains the Next.js route and document setup.
- `src/components` groups the portfolio page and reusable sections by feature.
- `src/data` holds portfolio content; `src/lib` contains testable helpers.
- `types` contains the app's shared TypeScript types.
