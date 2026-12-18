# AVADHANAM website

A lightweight, accessible, mobile-first static website for the AVADHANAM publishing imprint. Intended GitHub Pages address: https://avadhanambooks.github.io/.

## Structure
- `index.html` — homepage
- `assets/css/site.css` — visual design system and responsive styles
- `assets/js/site.js` — progressive enhancement and Gift Discovery interaction
- `books/` — catalogue and book detail pages
- `journal/` — 24 editorial guides covering birdwatching, gift discovery, seasonal occasions and book-buying questions
- `gift-discovery/`, `about/`, `contact/`, `questions/` — visitor information and discovery tools
- `privacy/`, `terms/` — starter policy pages requiring owner review
- `sitemap.xml`, `robots.txt` — crawl guidance

## Catalogue and brand policy
- This is an AVADHANAM-owned publishing website. Only books and products published or officially released under the AVADHANAM imprint may appear in the catalogue, product pages, gift finder, recommendations, structured product data or promotional placements.
- Never list, compare, recommend, advertise or affiliate-link to another publisher’s, seller’s, marketplace’s or brand’s products. The sole external purchase destination currently permitted is the retailer listing for an AVADHANAM title itself.
- If no AVADHANAM title fits a visitor’s interest, say so plainly. Do not fill the gap with third-party products.
- Add a future title only after AVADHANAM has actually published or formally approved it for public release; do not create fictional product cards or placeholder offers.

## Hosting
Static HTML/CSS/JS; no build step or paid service is required. In GitHub, open **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/(root)**, then save if Pages is not already enabled.

## Enable GitHub Pages
In repository **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/(root)**, then save. The GitHub Pages site will publish from the repository root. If GitHub shows a Pages setup prompt, complete this step once.

## Search and content structure
- `sitemap.xml` lists the public pages and editorial guides; `robots.txt` points crawlers to it.
- `llms.txt` summarizes the imprint, published catalogue, audience suitability and editorial guide URLs for systems that support the convention.
- Editorial pages use canonical URLs, descriptive metadata, Article structured data and visible FAQs; selected pages also expose FAQ structured data. These are clarity signals, not ranking guarantees.
- Gift and birdwatching articles link to relevant guides and the book page, while preserving the distinction between an activity book and a regional field guide.

## Before public launch
- Official retail cover is stored in the repository root and displayed on the homepage, catalogue and book detail page.
- Set a monitored contact email and confirm it works.
- Review Privacy Policy and Terms against the actual services and legal requirements.
- Verify every page, mobile layout, regional Amazon search links and canonical URLs after deployment.
- Submit the sitemap in Google Search Console and Bing Webmaster Tools after the site is live.

Do not add claims about book contents, reviews, results or availability unless verified against the actual published listing and files.