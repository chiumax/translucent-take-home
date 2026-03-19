# Changelog

## Paginated Queries

- **Server-side pagination.** `denials` query now accepts `offset`, `limit`, and `department` arguments, returning a `DenialPage` with `items`, `total`, and `hasMore`. Default page size is 20.
- **Server-side department filter.** Filtering moved from client to server so only matching rows are sent over the wire. A separate `departments` query provides the full list for the dropdown.
- **Apollo `fetchMore` + cache merge.** The client uses `fetchMore` with a custom merge policy (`keyArgs: ['department']`) to accumulate pages. Changing the department filter resets pagination automatically.
- **Load More button.** Shows "Showing X of Y" count and a "Load More" button when more pages are available.
- **`npm run dev`** added to start both the GraphQL server and CRA dev server in one command.

---

## Initial Implementation

## Performance

- **`useMemo` for derived data.** Chart aggregation is memoized so it only recomputes when the underlying data changes.
- **Apollo `InMemoryCache`.** The default cache means navigating away and back won't re-fetch unless the cache is evicted, avoiding redundant requests.

## Accessibility

- **Labelled filter control.** The `<select>` is associated with a `<label>` via `htmlFor`/`id`, so screen readers announce "Filter by department" when the control receives focus.
- **Semantic section + heading.** The chart is wrapped in a `<section aria-label="Denial breakdown chart">` with an `<h2>`, giving landmark navigation and a clear heading hierarchy (`h1` > `h2`).
- **Chart `role="img"` + `aria-label`.** Since Recharts renders SVG that is not inherently meaningful to assistive technology, the chart container is marked as an image with a descriptive label. The adjacent data table serves as the fully accessible alternative.
- **Native HTML controls.** Using a native `<select>` and `<table>` ensures keyboard operability and screen-reader compatibility without additional ARIA work.

## Setup Additions

The repo was missing several Create React App boilerplate files that `react-scripts` requires:

| File | Why |
|---|---|
| `public/index.html` | CRA entry HTML with `<div id="root">` |
| `src/index.tsx` | ReactDOM render entry point |
| `tsconfig.json` | TypeScript compiler config for `.tsx` resolution |
| `src/setupTests.ts` | Imports `@testing-library/jest-dom` matchers |
