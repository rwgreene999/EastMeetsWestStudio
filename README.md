# East Meets West Studio — modern gallery brochure

A modern rewrite of the old frameset website for **East Meets West Studio**, the studio of
**Edythe T. Newbourne** and her original Chinese brush paintings on rice paper.

This is a **brochure site**: it shows what she can do — the paintings themselves, with their
titles and dimensions — and provides her contact information. It is not a store. The only
mention of buying is on the contact page: *“If you are interested in contacting, talking, or
buying any art for sale, let us know.”*

The rewrite lives in this same folder, uses the same painting images and studio assets, and
needs no build tools or third-party packages.

## Review: what the old site did

The original site (2001–2020, with FrontPage 4.0 metadata and many saved revisions) was a
small framed art gallery with a few extra pages attached to it:

- **Frameset shell** — `index.html` / `index.htm` loaded `Header.htm` in a top banner frame,
  `TOC.htm` in a left navigation frame, and `Main.htm` in the main frame.
- **Header** — chop seal, `Name.gif` title, and links to the five collections plus
  Contact & Ordering.
- **Side navigation** — Home, Flowers, Birds, Landscapes, Bamboo, Miscellaneous, Contact,
  Ordering, and an old `Count.cgi` hit counter.
- **Home page** — five category thumbnails linking to the collections, plus banners for
  a Marco Island house for sale (`336 Nassau Ct`) and a 1971 Mercedes-Benz 280 SL.
- **Collection pages** — `Flower.htm`, `Birds.htm`, `Landscapes.htm`, `Bamboo.htm`,
  `Miscellaneous.htm`; each showed five thumbnail paintings.
- **Painting pages** — `Flower1.htm` … `Misc5.htm`; each displayed the full-size painting
  with a centered image on a tiled background and "Click Back to Return."
  The full painting scans already had the title, size, and price painted into the image.
- **Contact page** — artist biography, email address
  (`paintinglady3@gmail.com`), studio mailing address in Signal Mountain, and ordering,
  shipping, return, and agreement terms.
- **House listing pages** (`MainWithHouse.htm`, `Landscapes_MuckedUp.htm`) — brochure PDF,
  PowerPoint, MP4, YouTube links, Zillow and Realtor links. The pages and the
  `336 Nassau Ct.*` brochure files have been removed from the working copy.
- **Mercedes page** (`mercedes/info.html`) — description of the 1971 280 SL, brochure PDF,
  RM Sotheby's auction link, and an animated GIF, plus a folder `mercedes2/` with 26
  detailed photographs of the car that were not linked from the old HTML. Both Mercedes
  folders have been removed from the working copy.
- **Revision leftovers** — `index2.htm`, `.jak` Photoshop copies, and unused/broken
  images such as `D1_2356.jpg` / `D2_2356*`. These are left in place untouched. The
  FrontPage `*.ori` backups, `MainOri.htm`, `Headerori.htm`, `MainWithHouse.htm`,
  `Landscapes_MuckedUp.htm`, old home-page images (`Home.png`, `Home_o.png`,
  `Home_small.jpg`), and a stray `popd` file were removed before publishing.

### What changed in the rewrite

| Old | New |
| --- | --- |
| Framesets and FrontPage-generated table layouts | Semantic HTML5 with a sticky header, CSS Grid/Flexbox layout, and mobile navigation |
| 20 separate HTML documents | One small client-side app (`assets/app.js` + `assets/data.js`) with hash routes and deep links |
| Fixed 800×600 / `bg3.gif` tiled background | Responsive paper-and-ink design system (`assets/styles.css`) with Cormorant Garamond + Inter fonts embedded as woff2 data URIs (work even from `file://`) |
| Centered full image and browser Back button | Painting detail pages with breadcrumbs, title/dimension metadata, prev/next navigation, and a thumbnail strip |
| `Count.cgi` hit counter | Retired (server-side CGI counter is obsolete) |
| Sale prices, ordering/shipping/returns copy, and house/Mercedes sale pages | Removed from the new site — it is a brochure, not a shop |
| No image metadata outside the scans | Titles and dimensions transcribed from the painted inscriptions into `assets/data.js` |
| Old `Contact.htm` ordering terms | Bio and contact details kept; contact page carries the simple “let us know” invitation |

Everything remains a static site. Every painting image is the original file from `images/`;
no artworks were replaced or regenerated, and the original legacy gallery pages are still
on disk untouched (archived entries are in `legacy/`). The house and Mercedes sale assets
were removed before publishing.

## Run it

```bash
npm start
# → http://127.0.0.1:4173/
```

`npm start` runs the zero-dependency Node server in `server.mjs` (supports byte ranges; useful
for the legacy assets if you open the original pages). You can also open `index.html` directly
in a browser — all routes use hash navigation and all paths are relative. Any static web
server works too:

```bash
python3 -m http.server 4173
```

## Routes

| Route | Page |
| --- | --- |
| `#/` | Home: hero, five collections, artist band |
| `#/flowers`, `#/birds`, `#/landscapes`, `#/bamboo`, `#/miscellaneous` | Collection gallery (5 paintings each) |
| `#/flowers/1` … `#/miscellaneous/5` | Painting detail: title, dimensions, medium, reference number |
| `#/contact` | Artist biography, email, studio mailing address, and the “let us know” invitation |

## Project layout

```
index.html                 Modern app shell (header, footer)
assets/
  styles.css               Responsive design system and view styles
  data.js                  All 25 paintings: titles, dimensions, alt text
  app.js                   Hash router, view templates, mobile menu
  fonts/                   Source woff2 files (Cormorant Garamond, Inter); embedded in styles.css
server.mjs                 Zero-dependency static server with Range support
legacy/
  index.htm                Original frameset entry (with <base href="../"> added)
  index-original.html      Original root index.html (with base added)
images/                    Original painting scans and site graphics, unchanged
*.htm, Count.cgi           Original pages and revisions, left intact as artifacts
```

## Content notes

- Titles and dimensions (`Peony and Bluebird`, 22 × 26 in, etc.) are transcribed from the
  writing painted onto each full-size scan. Prices are **not** shown in the new site even
  though they appear inside some original scans.
- The artist biography follows `Contact.htm` faithfully; the original spellings
  “Zhejian Academy of Art, Hang Chow” and “Newbourne” are retained. Ordering, shipping,
  return, and payment terms are intentionally left out of the brochure.
- The contact page invitation is: “If you are interested in contacting, talking, or buying
  any art for sale, let us know.” The current email is `paintinglady3@gmail.com`.
- The house and Mercedes sale pages, the old house/Mercedes prices, and the old
  `eastmeetsweststudio@gmail.com` address are not linked or shown. The Mercedes folders,
  the house brochure files (`336 Nassau Ct.*`), and the house listing pages
  (`MainWithHouse.htm`, `Landscapes_MuckedUp.htm`) were removed.
- The archive entry points in `legacy/` use `<base href="../">` so the original frameset
  pages and their images still resolve when opened from the archive folder.
