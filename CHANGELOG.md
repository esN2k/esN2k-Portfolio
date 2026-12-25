# Changelog

## 2026-12-25

- Nut shop till page: the shop's own logo and name, the owner's first screen and the built-in help
- Takipte page: the opening screen, the empty office and the sample invitation

## 2026-12-24

- Nut shop till page: customer credit limits and the cashier activity report, with pictures
- New pages for the nut shop till, Takipte and staff time tracking, with videos and screenshots
- Removed links to the nut mix app and the nut shop POS, both are private now
- Each of the three main projects has its own page with what it does, who did what, how it works and where it falls short
- Turkish pages have their own addresses under `/tr/`, and old `?lang=tr` links lead there
- Pages are generated from `kaynak/` with `node derle.mjs`
- The Selçuk AI figure now shows a search test (25 of 40). The old count of 15,282 passages also included unreadable PDF content
- Added the product catalogue and corrected the note on the nut shop POS barcode work

## 2026-12-23, new design

- Rebuilt the site from scratch. The first screen shows two answers marked in red pen, with scores and reasons, and the top three projects
- Both languages now live in `index.html`, so the page also reads without JavaScript
- Removed the loading screen, the moving background and the old fonts

## 2026-12-23

### Changed

- Education, work dates and English results now match the current CV
- New projects: Nut Mix Calculator, Ahlat Nuts store, staff time tracking and nut shop POS
- Counters show decimals in the selected language's format

### Removed

- PerfectFrameAI and KAVURMA from the project list
- Old CV files and working notes in `docs/`, and a stray file in `tmp/`

## 2026-03-24

### Added

- English and Turkish language support with client-side language persistence
- Self-hosted font assets for Inter and JetBrains Mono
- Repository hygiene files: `.editorconfig`, `.gitattributes`, `.gitignore`
- Static SEO support files: `robots.txt`, `sitemap.xml`, `site.webmanifest`

### Changed

- Reworked the landing page structure, content flow, and accessibility handling
- Updated metadata and alternate language links for bilingual SEO
- Optimized the main profile image for faster page loads
- Simplified the project into a clean static GitHub Pages site

### Removed

- Legacy Flutter web build artifacts and unused bundled assets
- Unused third-party font dependency from Google Fonts
