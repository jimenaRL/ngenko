# Ngenko

Start the development server with `npm install` and `npm run dev`. Run
`npm run lint`, `npm run build`, and `node --test tests/*.test.mjs` to verify
changes.

Each page has a language-prefixed URL, such as `/es/videos`, `/en/escuela`,
or `/fr/ediciones/edicion-1`. Unprefixed routes redirect to the saved language
selection or the browser's preferred supported language, with Spanish as the
fallback. The navigation language selector preserves the current path, query,
and fragment, and remembers the selection for one year.

Edit page copy, navigation labels, metadata, and error messages in
`src/messages/es.json`, `src/messages/en.json`, and `src/messages/fr.json`.
Shared navigation and edition slugs live in `src/data/`; reusable components
are in `src/components/`.

Styling uses Tailwind CSS. The permitted grayscale palette is defined in
`src/app/globals.css`; use its `white-to-grey-*` utilities and black for text.
