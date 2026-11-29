# MacIsland Website

Official website for [MacIsland](https://github.com/navinvel/MacIsland-Releases), a Dynamic Island-inspired native macOS utility for MacBooks with a built-in notch.

## Local preview

Open `index.html` in a browser, or run a local static server:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Deployment

This repository deploys to GitHub Pages through `.github/workflows/pages.yml` whenever changes are pushed to `main`.

After the first push, open **Settings → Pages** and make sure the publishing source is **GitHub Actions**. The first successful workflow run publishes the site at `https://navinvel.github.io/MacIsland-Website/`.

## Product links

- Download: https://github.com/navinvel/MacIsland-Releases/releases/latest/download/MacIsland.dmg
- Releases: https://github.com/navinvel/MacIsland-Releases/releases
- Source and support: https://github.com/navinvel/MacIsland-Releases

## Screenshots

The screenshot gallery uses the official image assets in the MacIsland-Releases repository.

## Favicon

The site uses the supplied MacIsland app icon via `favicon.ico`, PNG favicon sizes, `apple-touch-icon.png`, and `site.webmanifest`.
