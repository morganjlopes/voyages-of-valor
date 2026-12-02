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

## Custom domain

Add a `CNAME` file containing the domain, point DNS at GitHub Pages, then in `_config.yml` set `url` to the domain and `baseurl` to an empty string. Every link and canonical URL follows from those two values.
