# Barcelona Procurement Company

A responsive React + Vite concept website for a founder-led consultancy. Initial service directions are healthcare billing support and IT/software; future areas are visibly labelled as planned.

Live website: https://ranausama420.github.io/barcelona-procurement-company/

## Pages

- `index.html`: homepage with prominent service cards, founder background and future capabilities.
- `services.html`: service directory.
- `healthcare-billing.html`: healthcare support capabilities, deliverables and engagement process.
- `it-software.html`: software capabilities, deliverables and engagement process.

Each page is emitted as a real HTML entry for GitHub Pages, so direct links and refreshes work without a server-side routing fallback. Service content and visuals live in `src/servicePages.jsx`; their styling is in `src/servicePages.css`.

## Run locally

```sh
npm install
npm run dev
```

Production check:

```sh
npm run build
npm run preview
```

## Publish

In repository **Settings → Pages**, select **GitHub Actions** as the publishing source. The included workflow builds and deploys each push to `main`. The relative Vite base supports the GitHub Pages repository path and a future custom domain.

## Brand and themes

- Edit `src/siteConfig.js` for the company name, founder content and public profile link.
- The supplied dark and light icons and wordmarks live in public/brand/.
- Replace `public/rana-saeed-ahmed.jpg` to change the portrait.
- Each HTML entry has its own page title and social metadata.
- Theme colours and branding layout live in src/themes.css. The theme control saves the selected mode across pages.

## Working interactions

- Responsive navigation with keyboard and mobile support.
- Dedicated healthcare and IT service pages, with a services directory.
- Project-brief builder with field validation and clipboard copy, followed by a public LinkedIn contact link.
- Expandable FAQs and reduced-motion support.
- No backend, patient-record collection, paid service, external form processor or automatic messaging is configured. The form explicitly explains that copying does not send a message.

## Content and scope

This is a working-brand concept preview, not evidence of incorporation, customers, completed service engagements or HIPAA certification. No fabricated testimonials or outcome metrics are included.

Founder background is a short paraphrase of the supplied public professional profile. Employment references do not imply company endorsement or a client relationship. Exact career dates and unsupported titles are intentionally excluded.

Sources:

- [Rana Saeed Ahmed's professional profile](https://www.linkedin.com/in/rana-saeed-ahmed-mcips-49b37a1b/)
- [Vite GitHub Pages deployment guidance](https://vite.dev/guide/static-deploy.html#github-pages)
- [GitHub Pages custom workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

Visual references, without copied brand assets or affiliation:

- [BCG](https://www.bcg.com/) — consultancy information hierarchy and confident typography.
- [Thoughtworks](https://www.thoughtworks.com/) — technology-service positioning and editorial layouts.

The founder portrait was supplied by the project owner for this website. The Barcelona logos were supplied by the project owner. Icons use Lucide (ISC); fonts use Google Fonts (DM Sans and Manrope, open font licences), with local system fallbacks.
