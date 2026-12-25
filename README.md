# Ngenko

Start the development server with `npm install` and `npm run dev`. Run
`npm run lint`, `npm run build`, and `node --test tests/*.test.mjs` to verify
changes.

The site supports Spanish (`es`), English (`en`), and French (`fr`). Each
language has its own URL, such as `/es` or `/en`. Unprefixed URLs redirect
using the visitor's saved language selection, then their browser preferences,
with Spanish as the fallback. The language switcher remembers a selection in
a one-year cookie and keeps the current path, query, and fragment.

Edit visible copy and metadata in `src/messages/*.json`. Shared navigation
data lives in `src/data/navigation.ts`; reusable components are in
`src/components/`. The locale-specific root layout supplies the shared header,
main landmark, and footer to every page.

Styling uses Tailwind CSS. The permitted grayscale palette is defined in
`src/app/globals.css`; use its `white-to-grey-*` utilities and black for text.
