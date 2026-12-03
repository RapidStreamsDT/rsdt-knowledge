# Instructions for agents

This repository holds findings about the Rapid Streams ESDT project (NASA award AMT-23-0044). [README.md](README.md) lists the pages.

## This repository is public

Only add material that is already public or cleared for release: findings from public data sources (USGS, NWS, USACE, NASA data products) and the sites' maps. Do not add project plans, milestones, schedules, partner information, internal reviews or assessments of prior work, or anything from internal documents, even summarized. If unsure, leave it out and ask.

## Writing

- **Content:** keep pages to findings: facts, numbers and their sources. No conversation logs, transcripts, drafts or opinions about people.
- **Sources:** every new fact names its source (dataset, API or URL) and the date it was checked.
- **Layout:** pages are flat markdown files in the repository root, named in lowercase with hyphens, linked with relative links.
- **Maps:** GeoJSON files go in `maps/`, named `<site>-<content>.geojson`, in WGS84 longitude and latitude. Keep each file small (under about 1 MB) and for display only. Every feature carries `name`, `description`, `source` and `date_checked`, plus GitHub styling properties (`stroke`, `fill`, `marker-color` and similar). Link each map from its site page.
- **Story maps:** guided web pages in `stories/<site>/`, published with GitHub Pages. They share `stories/story.js` and `stories/story.css`, read GeoJSON from `maps/`, and use only public-domain basemaps (USGS The National Map). Small chart data files sit beside each page.
- **Style:** American English, and no em-dashes.
- **Pull requests:** propose changes as pull requests; do not push directly to `main`.
