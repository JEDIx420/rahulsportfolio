# Rahul Pradeep — portfolio

[Visit the live portfolio](https://jedix420.github.io/rahulsportfolio/)

A responsive portfolio for a content strategist and ghostwriter. Visitors can browse two case studies, open writing samples and videos, read testimonials, and connect with Rahul on LinkedIn or X.

## Run locally

Serve this folder with any static web server. With Python 3 installed, run `python3 -m http.server 8000` and open [the local site](http://localhost:8000/). There are no package installs, build steps, or API keys.

## Make changes

- Edit `index.html` for copy, case studies, contact links and search metadata. Keep the LinkedIn and X links in the contact section and structured data in sync.
- Edit `style.css` for layouts, colors and animation. The portrait uses an SVG clipping path matched to the photo in `assets/rahul.webp`. The ambient gradients and section animations respect the browser’s reduced motion setting.
- Edit `app.js` for the mobile menu, scroll progress, active navigation, section entrances, dialogs and swipeable testimonials. The quotes rotate every five seconds while in view. Visitors can pause or restart the rotation. Reduced motion starts it paused. Keep one selector button per testimonial.
- When changing the public URL, update the canonical link, social metadata and structured data in `index.html`, along with the link above.

## Publish

GitHub Pages serves the root of `main`. Changes pushed to this branch publish automatically. Keep `.nojekyll` at the root for static delivery.

## Checks before publishing

Test the navigation, focus order, dialogs, Escape key, testimonial controls and contact links. Check both standard and reduced motion. Verify that “Let’s talk” and “View my work” are visible without scrolling at 320 × 568, 390 × 844, 568 × 320, 844 × 390, 768 × 1024, 1280 × 720 and 1440 × 900. Review linked Google Docs in a signed-out browser after changing sharing settings.

## Assets

The portrait, project imagery and client logos come from Rahul’s supplied portfolio. The case studies use reported results. All trademarks belong to their owners. The site uses self-hosted DM Sans and Newsreader under the SIL Open Font License. License files are in `assets/fonts`. The social preview in `assets/cover.jpg` is a 1200 × 630 rendering of the cover with Rahul’s X handle.
