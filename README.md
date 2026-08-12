# Frappe HR documentation starter

A typed React documentation app inspired by the public Frappe HR feature pages. The app uses Vite, SWC, strict TypeScript, Jotai, Vitest, Testing Library, ESLint, Prettier, and Husky.

## Start the app

```bash
npm install
npm run dev
```

Build a production bundle with `npm run build`.

## Edit documentation

Each topic has one plain TypeScript file in `src/content/pages`. A page contains a title, category, description, and a list of sections. Most documentation updates only require editing one of these files.

To add a new page:

1. Add its slug to `src/types/documentation.ts`.
2. Create its content file in `src/content/pages`.
3. Export it from `src/content/pages/index.ts`.
4. Add the slug to `src/config/navigation.ts`.

The application renders every page through the reusable components in `src/components/documentation`. Navigation and page content stay separate.

Add images to `public/assets`, then reference them with a path such as `/assets/example.webp`. Replace the included Frappe screenshots with images from your modified product before publishing.

## Quality checks

```bash
npm run quality
```

The pre-commit hook runs the same quality gate. It checks prohibited characters, formatting, lint rules, TypeScript, focused tests, and the production build.
