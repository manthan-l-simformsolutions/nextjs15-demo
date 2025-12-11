# Next.js 15 demo playground

This repo showcases the major updates in **Next.js 15** running on **React 19**. The homepage (`app/page.tsx`) demonstrates the concepts listed below with working code samples you can inspect and extend.

## Quick start

```bash
npm install
npm run dev          # Turbopack-powered dev server
npm run build        # Production build with the Rust compiler
npm run start        # Serve the production build
npm run lint         # ESLint + Next rules
```

Open `http://localhost:3000` and explore the cards on the homepage.

## What is implemented

### 1) Server Actions improvements
- File: `app/actions.ts` with the `addFeedback` server action.
- Client hook: `useActionState` + `useOptimistic` in `app/components/FeedbackForm.tsx` (React 19).
- Behavior: form posts directly to the server, validates input, writes to HTTP-only cookies (`lib/feedback.ts`), and triggers `revalidatePath("/")` with no client fetch.

### 2) Next.js compiler enhancements
- Config: `next.config.ts` enables console stripping in production via the Rust compiler and prefers AVIF/WebP image outputs.
- Partial Prerendering is toggled on in `next.config.ts` to let the compiler split static shells from streaming regions.

### 3) App Router optimizations
- `app/page.tsx` is an async server component using Suspense boundaries (`EdgeMetrics`, `DataFetchingPanel`, `PprStream`) so slow data streams without blocking navigation.
- Route-level caching is set with `export const revalidate = 120` + `dynamic = "force-static"` to keep the shell hot while data refreshes.

### 4) React 19 integration
- React 19.2 ships by default (`package.json`).
- Client island uses new hooks: `useActionState` and `useOptimistic` for instant feedback during server action submissions.
- Async server components stream content through Suspense.

### 5) Image Component updates
- `app/page.tsx` uses the modern Image component with `placeholder="blur"`, smart `sizes`, and AVIF/WebP output preferences set in `next.config.ts`.
- Demonstrates eager loading for above-the-fold media and optimized fallbacks.

### 6) Partial Prerendering enhancements
- `next.config.ts` enables `cacheComponents` (the current flag for PPR).
- `app/page.tsx` uses Suspense with async server components (`PprStream`, `EdgeMetrics`) so the static shell is delivered instantly and data streams as it resolves.

### 7) Turbopack improvements
- `npm run dev` uses `next dev --turbo` to exercise the latest Turbopack hot-module updates.
- Production still uses the stable `next build` pipeline.

### 8) Updated data fetching patterns
- `lib/demo-data.ts` centralizes async data helpers to keep fetch logic close to the server.
- `DataFetchingPanel` illustrates background revalidation and server-first fetching with timestamps to make cache behavior visible.

### 9) Enhanced middleware capabilities
- `middleware.ts` adds lightweight tracing headers (`x-demo-middleware`, `x-url`) to every request, showing how to run logic at the edge before rendering.

## File guide
- `app/page.tsx` — Landing page that stitches together all demos.
- `app/components/FeedbackForm.tsx` — Client is land using React 19 action hooks.
- `app/actions.ts` — Server Actions with validation + path revalidation.
- `lib/feedback.ts` — Cookie-backed storage helpers for the action demo.
- `lib/demo-data.ts` — Async helpers that simulate edge-friendly fetching.
- `middleware.ts` — Edge middleware example with custom headers.
- `next.config.ts` — PPR opt-in, compiler tweaks, and image defaults.

## Trying things out
- Submit feedback in the Server Actions card to see optimistic UI and server validation.
- Throttle the network in DevTools to watch Partial Prerendering stream the slow cards while the page shell stays responsive.
- Inspect response headers to see middleware output.
- Run `npm run dev` to feel Turbopack’s faster reload loop.
