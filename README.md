# Portfolio

Use Node.js 20.19+ or 22.12+ (as supported by Vite). Install dependencies with
`npm ci`, then run `npm run dev` for development.

Run `npm run build` to generate the static site in `dist/`. Run
`npm run preview` to test the production build locally.

For Hostinger Single Web Hosting, upload **the contents** of `dist/` to
`public_html`, preserving the directories and replacing the existing site files.
The build includes all nine HTML pages and their assets; it does not require
Node.js or rewrite rules on the host. Clear the host's cache if old pages remain.
