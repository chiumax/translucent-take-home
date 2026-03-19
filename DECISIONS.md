# Document performance & accessibility choices here

## setup decisions
looks like a cra project `react-scripts`
added boilerplate files:
- index.html
- tsconfig.json
- index.ts

added `npm run dev` to start server and cra, added logging for server.

added `nodemon` for hot reload.

## things to think about
just for the sake of this take home, i will take into consideration scaling requirements but none of these are actually needed for this specific app.
- data caching
- url filter query
- virtualization for rendering
- paginated query calls

## tasks

### denial chart component
- initially claude decided to do a bar chart, though based on UX pie chart is better
- highlights based on selected department
- hover details on department

### department filter dropdown > hooks into existing query
normally would just simple filter on client side but for scaling purposes:
- modified server to accept department filter prop (optional -- backwards compatible)
- pagination

### make test pass
- it passes with denial chart implementation

### other changes made, a11y considerations
- added tailwind for styling (coinbase-style themeing)
- added pagination to query
- devx organized the repository
- types

a11y
- use semantic html (native html for table components and select)
- correct aria-labels
- inputs use label
- color contrast (wcag aa)
- infite scroll, updated data (aria-live)
- table caption
- loading


### things i would change in the future
- componentize components with common styling (reduce duplicates)
- `useContext` when building a more complex application (no need to prop drill)
  - decided to 
- look into how apollo handles caching for potential browser optimizations
- `useAllDenials` needs to revised (needed for getting metadata on all departments for pie chart)
- sort for the table?
- add virtualization
- add searchparams filter query(shareable, easy to refresh)
- keyboard interaction with pie chart?
- jest-axe automated accessibility testing
- loading?
