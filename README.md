# DaFishieSG

Mobile-first fishing guide for Singapore, published at https://woesmit.github.io/dafishiesg/.

## What's on the site

- **Official open-water fishing directory:** 24 PUB/NParks reference listings, with official-source links and an agency/region/search filter. Map pins are approximate navigation references, **not legal fishing-zone boundaries**. Check the authority's map and on-site signs.
- **14-day fishing planner:** rolling Singapore-time morning/evening daylight windows and an island-wide rain outlook from Open-Meteo, with separate freshwater and coastal context. These are **planning suggestions, not catch forecasts**. Coastal times are not adjusted for tides; check NEA.
- **Paid fishing ponds:** directory in `ponds.js`, rendered by `ponds-ui.js`. Paid fish ponds, children's longkang fishing, and primarily-prawning venues with possible fish options are explicitly distinguished. Each listing includes venue address and directions, available operator and gallery links, fishing prices (or a call-to-confirm notice), applicable guidelines, and linked public feedback.

## Pricing, photos and public reviews

The paid-pond directory records an **editorial review date** and labels each listed price as **operator-published**, **third-party report**, or **unverified**. Published session prices are not live transactions and may change, especially during promotions, holidays or changes of ownership. Confirm the current tariff, booking and bait/lure rules with the venue.

Gallery thumbnails, where available, are remotely hosted source photos and carry attribution; other listings link directly to publisher/operator galleries. Do not infer that all venue types have images or that a photo depicts a particular catch type. Image errors fall back to the original gallery.

Public review highlights/cautions are brief editorial summaries from linked sources, **not continuously refreshed ratings, guaranteed catch information, or direct quotes**. The “latest public reviews” link opens the public listing directly for fresh visitor feedback.

### Recurring editorial audit

The GitHub Actions workflow `.github/workflows/pond-audit.yml` runs at **9:00 am Singapore time on the 1st and 15th of every month** (and can run manually). Its script `scripts/pond-audit.mjs` checks source availability and creates/comments on the standing GitHub issue [Pond prices and reviews refresh](https://github.com/woesmit/dafishiesg/issues/2), providing venue-specific links and a review checklist. This is an **audit reminder**, not an automatic approved price scraper, public-review feed or publication of new claims. Human/source verification is needed before updating `ponds.js`; do not advance the editorial review date just because the script ran.

## Develop and validate

Static HTML/CSS/JavaScript and Leaflet 1.9.4 with OpenStreetMap, without a bundler or application API keys. Use Node 24 for `npm test`. Use `npm start` with Python 3 installed to serve locally on port 8000. Geolocation requires HTTPS or localhost plus browser permission; user position stays on the device (OpenStreetMap receives its normal tile requests).

The tests cover fishing-location data integrity/filtering, 14-day planner arithmetic, and pay-pond data provenance/filtering. Public web assets are deployed through `.github/workflows/static.yml` after tests pass. GitHub Pages source should be set to **GitHub Actions** in repository Settings → Pages. Pushing to `main` triggers deployment; custom paths are relative to `/dafishiesg/`.

## Legal and source accuracy

The open-water directory lists officially described locations but **no surveyed fishing zones, shoreline permissions or legal polygons**. Never infer legal access from a general pin, radius, park extent or whole reservoir. PUB blue-railing sections and NParks signs remain authoritative. Locations and temporary closures must be revisited when source information changes.

Paid venues are private/commercial operations, not PUB/NParks public designated fishing areas. Some entries have **uncertain access, a reported fish option or unverified prices**; read the warnings and call before travel. For every substantive change, verify a direct source and record the editorial check date. Do not fabricate, bulk-copy or scrape user reviews.

## Credits

A development by [Aura](https://aura-hub.net/). Leaflet assets are vendored under `vendor/`; see `vendor/LICENSE`. OpenStreetMap attribution remains visible. Follow tile usage policies; do not bulk-download tiles.
