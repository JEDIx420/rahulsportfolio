# Rahul Pradeep — portfolio

[Visit the live portfolio](https://jedix420.github.io/rahulsportfolio/)

A responsive portfolio for a content strategist and ghostwriter. Visitors can browse two case studies, open writing samples and videos, read testimonials, and connect with Rahul on LinkedIn or X.

## Run locally

Serve this folder with any static web server. With Python 3 installed, run `python3 -m http.server 8000` and open [the local site](http://localhost:8000/). There are no package installs, build steps, or API keys.

## Make changes

- Edit `index.html` for copy, case studies, contact links and search metadata. Keep the LinkedIn and X links in the hero, contact section and structured data in sync.
- Edit `style.css` for layouts, the color palette and responsive behavior. The portrait uses an SVG clipping path matched to the photo in `assets/rahul.webp`.
- Edit `app.js` for the mobile menu, active navigation, dialogs and swipeable testimonials. Keep one progress dot per testimonial.
- When changing the public URL, update the canonical link, social metadata and structured data in `index.html`, along with the link above.

## Publish

GitHub Pages serves the root of `main`. Changes pushed to this branch publish automatically. Keep `.nojekyll` at the root for static delivery.

## Checks before publishing

Test the navigation, focus order, dialogs, Escape key, testimonial arrows and contact links. Verify the layouts in portrait and landscape, including widths of 320, 390, 768, 1024 and 1440 pixels. Review linked Google Docs in a signed-out browser after changing sharing settings.

## Assets

The portrait, project imagery and client logos come from Rahul’s supplied portfolio. The case studies use reported results. All trademarks belong to their owners. Inter and DM Sans are self-hosted under the SIL Open Font License. License files are in `assets/fonts`.
