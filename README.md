# Hollander Auto Parts

A demonstration marketplace for genuine OEM and recycled automotive parts. Browse a typed catalog
by category or vehicle make, save parts to a session-only wishlist, and build an inquiry cart.

This is a frontend demonstration: no inquiries are transmitted, no payments are processed, and the
sample stock shown is illustrative only.

## Stack

- Vite (static single-page app)
- React 19
- TanStack Router (file-based routes, client-side loaders)
- TypeScript
- Tailwind CSS v4
- Radix UI / shadcn-style components
- Vitest + Testing Library

## Development

Requires Node.js 20+.

```sh
npm install
npm run dev
```

The dev server runs on `http://localhost:8080`.

> **Note on dependency resolution:** no lockfile is committed on purpose. The build host resolves
> dependencies at build time (Cloudflare picks Bun here because `bunfig.toml` is present), which
> guarantees the native binaries match its Linux runtime. Lockfiles generated on Windows omit the
> Linux-only `lightningcss` / `@emnapi` variants and break the build.

## Scripts

| Script            | Purpose                      |
| ----------------- | ---------------------------- |
| `npm run dev`     | Start the dev server         |
| `npm run build`   | Production build to `dist/`  |
| `npm run preview` | Preview the production build |
| `npm test`        | Run the test suite (Vitest)  |
| `npm run lint`    | Lint with ESLint             |
| `npm run format`  | Format with Prettier         |

## Deploying

The build is a static site in `dist/`, so any static host works.

### Cloudflare (Wrangler, recommended)

The dashboard "Upload and deploy" uploader is unreliable for folder uploads and can hang or
silently fail; Wrangler uploads the same files reliably.

```sh
npx wrangler login   # once
npm run deploy       # builds dist/ and deploys it
```

`wrangler.jsonc` serves `dist/` as Workers static assets with
`not_found_handling: "single-page-application"`, so deep links such as `/products/bmw-engine`
resolve to the app. The deployed URL is `https://hollander-autoparts-v2.<your-subdomain>.workers.dev`.
Run `npm run deploy:dry-run` to validate the bundle without uploading.

### Cloudflare Pages

Alternative dashboard route ("Need to use the legacy Pages workflow? Continue to Pages"):

- Build command: `npm run build`
- Build output directory: `dist`
- Node version: 20 or newer

### Any static host

Upload the contents of `dist/`. The host must serve `index.html` for unknown paths (SPA fallback).

## Project layout

```
index.html         App shell and static metadata
src/
  main.tsx         Client entry: mounts the router
  router.tsx       Router instance
  routes/          TanStack Router file-based routes
  components/      Page sections, catalog UI, shared shell, UI primitives
  lib/             Catalog data, SEO/head helpers, utilities, error reporting
  styles.css       Semantic automotive design tokens and global styles
public/            Static assets (favicon, images, robots.txt, _redirects)
```
