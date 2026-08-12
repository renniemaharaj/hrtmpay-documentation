# Frappe HR documentation starter

A tiny React + Vite documentation app inspired by the information architecture and visual language of the supplied Frappe HR feature pages. It includes all nine requested topics, a fully worked Payroll page, local payroll screenshots, responsive navigation, full-site search, semantic headings, previous/next links, and light/dark themes.

## Run it

```bash
npm install
npm run dev
```

Build a production bundle with `npm run build`.

## Modify the documentation

Most day-to-day edits happen in `src/data/docs.js`:

- `navigation` controls sidebar groups and page order.
- `pages` controls page titles, introductions, sections, notes, steps, and images.
- Add an image to `public/assets/`, then use its `/assets/filename.ext` path in a section.

The shared shell and document components live in `src/App.jsx`. Design tokens, responsive rules, and typography live in `src/styles.css`.

## Source notes

The research sources were the nine public pages supplied in the project brief, including [Payroll](https://frappe.io/hr/payroll) and [Payroll Tax & Reports](https://frappe.io/hr/payroll-tax-and-reports). The starter adapts their subject structure into concise documentation-oriented copy; it does not embed the original site or depend on its Builder markup.

The five payroll screenshots in `public/assets/` were downloaded from the public Frappe Payroll page and remain attributable to Frappe. Replace them with screenshots of your modified product before publishing your own documentation.
