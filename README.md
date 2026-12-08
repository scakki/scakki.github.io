# Shivayogi Akki: research portfolio

A static site for GitHub Pages: plain HTML, CSS and a little JavaScript. There is no build step, no framework and no third-party script, font or analytics.

## Run it locally

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open http://127.0.0.1:8000. Opening `index.html` directly also works, but some browsers block video playback from `file://`.

## Files

- `index.html`: the homepage (hero robot reel, selected research, project-by-area map, more projects, publications, background, contact).
- `projects/*.html`: one page per project. They are written out by a small generator kept outside this repo (see "Editing project pages").
- `styles.css`: all styling. Colour tokens are at the top, with light and dark themes.
- `theme.js`: applies the saved or system theme before first paint.
- `script.js`: the theme toggle, the hero robot picker, and playing videos only while they are on screen. With reduced motion, videos don't autoplay and show their controls instead.
- `assets/media/`: compressed H.264 videos (`+faststart`) and poster JPEGs, grouped by project.
- `assets/favicon.svg`.

## Rules for content

- Every figure carries a provenance tag: `.source.sim` (simulation), `.source.hw` (physical robot), `.source.ill` (illustration) or `.source.mock` (mock data). Don't publish an illustration without its tag.
- Work under double-blind review is not on the site at all: no pages, videos, assets or mentions, until the review ends.
- No external fonts, analytics or embedded widgets.

## Editing project pages

Each project page is generated from a body file by `make_pages.py`, which adds the shared header, footer and "next project" link. The body files and the generator live in the working folder next to this repo (`../_work/pages/`), so drafts don't get published by accident. After editing a body file:

```sh
python3 ../_work/pages/make_pages.py
```

For a quick text fix you can also edit `projects/*.html` directly. A later generator run will overwrite that edit unless you also make it in the body file.

## Regenerating media

The videos were rendered from the project repositories with scripts kept in `../_work/scripts/`, because they depend on private research code:

- `rv_record.py`: records the rolac_viz dashboard in mock mode.

Encode at 720 to 1120 px wide, with heights divisible by 16, CRF 27 to 31, `yuv420p` and `+faststart`.

## Publishing

GitHub Pages deploys from `main` at the repository root. The redesign is on the branch `redesign-2027`. To publish it, merge that branch into `main` and push. Nothing goes live until `main` is pushed.

Before publishing, check:

- Every page at 390, 768, 1024 and 1440 px, in both themes.
- No horizontal scroll and no console errors.
- All links work.
