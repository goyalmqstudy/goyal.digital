# Portfolio

Use Node.js 20.19+ within the 20.x series or Node.js 22.12+. Install dependencies with
`npm ci`, then run `npm run dev` for development.

Run `npm run build` to generate the static site in `dist/`. Run
`npm run preview` to test the production build locally.

For the current Hostinger Git deployment, run `npm run build:deploy` and commit
the resulting root HTML, `assets/`, `images/`, and favicon along with the source
changes. Hostinger serves those built files directly; the Vite HTML entries live
in `site/`. Keep older hashed assets so cached pages continue to work.

Alternatively, upload **the contents** of `dist/` to `public_html`, preserving
the directories. The build does not require Node.js or rewrite rules on the host.
Clear the host's cache if old pages remain.
