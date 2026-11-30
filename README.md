# Voyages of Valor

Brochure site for Voyages of Valor: illustrated Christian biographies for kids, by Danielle Lopes.

Live at https://morganjlopes.github.io/voyages-of-valor/

Plain HTML, CSS and a little vanilla JS. No build step.

```
index.html            the whole page
404.html              GitHub Pages "not found" page
assets/css/styles.css design tokens live at the top in :root
assets/js/main.js     mobile menu, scroll reveal, book details dialog
assets/img/           web-sized WebP images, favicon, social preview
```

## Run it locally

```bash
python3 -m http.server 4321
```

Then open http://localhost:4321.

## Common edits

- **Add or update a book:** copy one `<li class="book">` block in `index.html`. The hidden `.book-desc` paragraph is what the pop-up shows. Add a cover to `assets/img/` at about 640px wide (`magick cover.png -resize 640x -quality 80 cover.webp`).
- **Shop links:** buying still happens on the Wix store. Search `index.html` for `reclaimingrest.wixsite.com` to repoint them (Shopify, Stripe Payment Links, etc.).
- **Patron tiers and "Suggest a Hero":** these open an email to VoyagesOfValor@gmail.com with the subject filled in. Swap the `mailto:` links for a payment or form link when one exists.

## Deploy

GitHub Pages serves the `main` branch from the repo root. Push to `main` and the site updates in a minute or so.

For a custom domain, add a `CNAME` file with the domain, point DNS at GitHub Pages, and update the `canonical`, `og:url` and `og:image` URLs in `index.html`.
