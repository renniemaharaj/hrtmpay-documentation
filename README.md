# HrtmPay documentation

A typed React documentation app for HrtmPay. The app uses Vite, SWC, strict TypeScript, Jotai, Vitest, Testing Library, ESLint, Prettier, and Husky.

## Start the app

```bash
npm install
npm run dev
```

Build a production bundle with `npm run build`.

## Edit documentation

Feature overview topics have plain TypeScript files in `src/content/pages`. Detailed operational guides are grouped by business area in `src/content/pages/guides`. A page contains a title, category, description, source link, and a list of sections. Most documentation updates only require editing one guide entry.

To add a new page:

1. Add its slug to `src/types/documentation.ts`.
2. Create its content file in `src/content/pages`.
3. Export it from `src/content/pages/index.ts`.
4. Add the slug to `src/config/navigation.ts`.

The application renders every page through the reusable components in `src/components/documentation`. Navigation and page content stay separate.

Documentation media should be hosted on a content server and referenced by HTTPS URL. The reusable media placeholder validates the remote image, video, or audio in the browser and displays the media only after it loads successfully. Missing URLs and unavailable assets remain visible as maintainable placeholders.

Run `npm run validate:media` when importing or changing remote article or feature-page assets. This network-dependent audit checks every unique media URL for a successful response and the expected image or video content type. It is intentionally separate from the offline pre-commit quality gate.

## Imported reference corpus

The comprehensive operational layer is stored as Markdown in `src/content/articles`. It contains adapted copies of the official instructional structure, including headings, procedures, notes, tables, links, and remote media references. Documentation screenshots are not bundled in the repository.

Regional payroll documentation is intentionally limited to Trinidad and Tobago and Guyana. The Trinidad and Tobago guide documents the current HrtmPay calculation design supplied by the product team. The Guyana guide is a structured maintenance shell and must not be used for live payroll until reviewed content is added.

- `src/content/articles/IMPORT_REPORT.md` maps every HrtmPay article to its official source and records its content and asset counts.
- `scripts/import-frappe-docs.mjs` regenerates the articles from an already downloaded HTML corpus.

Imported remote images are temporary implementation references. Replace each URL with an approved HrtmPay content-server asset before publishing documentation to customers.

## Quality checks

```bash
npm run quality
```

The pre-commit hook runs the same quality gate. It checks prohibited characters, formatting, lint rules, TypeScript, focused tests, and the production build.
