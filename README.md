# Voyages of Valor

Brochure site for Voyages of Valor: illustrated Christian biographies for kids, by Danielle Lopes.

Live at https://morganjlopes.github.io/voyages-of-valor/

A Jekyll site that GitHub Pages builds on every push to `main`. No theme, no JavaScript framework.

```
_config.yml              site name, URL, order email
index.html               home page
books/index.html         /books/ listing every book
books/<slug>.md          one file per book; becomes /books/<slug>/
_layouts/default.html    <head>, header, footer
_layouts/book.html       individual book page
_includes/               header, footer, book card, Buy Now button, structured data
assets/css/styles.css    design tokens live at the top in :root
assets/fonts/            self-hosted Fraunces and Wix Madefor Text (SIL Open Font License)
assets/img/              WebP images in several widths; og/ holds per-book social preview images
```

## Run it locally

```bash
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000/voyages-of-valor/. The `Gemfile` pins the same Jekyll and plugin versions GitHub Pages uses.

## Add a book

1. Copy any file in `books/` to `books/<slug>.md` and update `permalink`, `person`, `title`, `description`, `blurb`, `order`, `price`, `themes` and the cover fields.
2. Add the cover in three widths. Phones load the smaller ones, so all three must exist:

   ```bash
   magick cover.png -resize 640x -quality 80 assets/img/<slug>.webp
   magick cover.png -resize 480x -quality 78 assets/img/<slug>-480.webp
   magick cover.png -resize 320x -quality 78 assets/img/<slug>-320.webp
   ```

3. Add a 1200x630 social image at `assets/img/og/<slug>.jpg`.

The book then shows up on the home page, the `/books/` listing, the footer, "More voyages", and `sitemap.xml` automatically.

## Buy Now

Each book's Buy Now button uses its `checkout_url`. Leave it empty and the button opens a pre-filled order email to `order_email` from `_config.yml`. Paste in a Stripe Payment Link (or any checkout URL) to send buyers straight to payment:

```yaml
checkout_url: https://buy.stripe.com/...
```

Set `status: coming-soon` to swap Buy Now for a "Notify me" email button.

## SEO

- `jekyll-seo-tag` writes titles, descriptions, canonical URLs and Open Graph/Twitter tags from each page's front matter.
- `jekyll-sitemap` generates `sitemap.xml`; `robots.txt` points to it.
- Book pages carry Product and BreadcrumbList structured data; `/books/` carries an ItemList.

## Performance and mobile

Audited on 2026-12-01 with mobile Lighthouse 12 (a simulated mid-range phone on slow 4G) against the live site, plus hands-on checks at 320×640 and 375×812.

| Page | Performance | Accessibility | Best practices | SEO | First text | Main image | Page weight |
|---|---|---|---|---|---|---|---|
| Home | 85 → **99** | 96 → **100** | 100 | 100 | 3.2s → **0.9s** | 3.5s → **1.8s** | 602 → **400 KiB** |
| `/books/` | 94 → **100** | 96 → **100** | 100 | 100 | 1.8s → **0.8s** | 2.8s → **1.7s** | 474 → **234 KiB** |
| Book page | 98 → **100** | 96 → **100** | 100 | 100 | 1.8s → **0.8s** | 1.8s → **1.5s** | 473 → **322 KiB** |

No layout shift and no blocking JavaScript on any page, before or after.

### What changed

- **Fonts** live in `assets/fonts/` and are preloaded, instead of loading from Google Fonts. That removed about a second of blank screen on mobile.
- **Images** come in several widths with `srcset`, so phones download covers at 320–480px instead of 640px. Covers go through `_includes/cover.html`.
- **Buy Now stays reachable on phones.** The header keeps a compact Buy Now, the hero is shorter so its button shows on the first screen, and book pages get a sticky Buy Now bar that hides while the main button is visible.
- **The `/books/` list is compact on phones**: a small cover beside the title and price. Each book went from 683–767px tall to 414–470px at 320px wide.
- **Fade-in animations** never hide content that's on screen at load, and everything stays visible if `main.js` fails to load.
- **Accessibility:** footer and breadcrumb text meet WCAG AA contrast, touch screens get larger tap areas on small links, and the mobile menu dims and locks the page, closes on outside tap or Escape, and keeps focus inside it.

### Known limits

- **Buy Now opens an email** until a book has a `checkout_url`. Phones without a mail app set up can't complete that.
- **GitHub Pages lets browsers cache files for only 10 minutes**, which Lighthouse flags. It can't be changed on GitHub Pages; a custom domain behind a CDN such as Cloudflare could.
- **Phones with sharp screens get the 480px covers**, so Lighthouse reports a few KiB of "oversized" images. That's deliberate, to keep covers crisp.
- **The fonts cover Latin characters only.** Anything else, such as the → arrow in text links, falls back to a system font.

### Keeping it fast

- Every new cover needs all three widths (see [Add a book](#add-a-book)). Other new images should get smaller variants and a `srcset` the same way.
- To re-run the audit (needs Chrome):

  ```bash
  npx lighthouse https://morganjlopes.github.io/voyages-of-valor/ --only-categories=performance,accessibility,best-practices,seo --view
  ```

## Custom domain

Add a `CNAME` file containing the domain, point DNS at GitHub Pages, then in `_config.yml` set `url` to the domain and `baseurl` to an empty string. Every link and canonical URL follows from those two values.
