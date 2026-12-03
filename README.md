# Rapid Streams ESDT: shared knowledge

Findings for the Rapid Streams Earth System Digital Twin, a river flood project funded by NASA's Earth Science Technology Office (award AMT-23-0044). This first public set covers the three study sites: the floods, the river gauges that observed them, and maps of the basins that drain to them. More project material will be added over time.

## Sites

| Page | What it covers |
|---|---|
| [la-crosse.md](la-crosse.md) | Mississippi River at La Crosse, WI: April 2023 snowmelt flood |
| [ohio-pilot.md](ohio-pilot.md) | Ohio River from Cannelton to Newburgh: April 2025 flood |
| [omaha-council-bluffs.md](omaha-council-bluffs.md) | Missouri River at Omaha, NE and Council Bluffs, IA: 2011, 2019 and 2024 floods |

## Story maps

- [La Crosse, April 2023](https://rapidstreamsdt.github.io/rsdt-knowledge/stories/la-crosse/): a guided, zoomable story of the flood, from the snowmelt basin to the crest at La Crosse, with gauge charts. Source in [stories/](stories/).

## Maps

The [maps](maps/) folder holds GeoJSON files. Open one on GitHub to see it as an interactive map; click a shape or marker for its details (name, IDs, flood peak, source and date checked).

| Site | Upstream basin | Gauges | Other |
|---|---|---|---|
| La Crosse | [basin](maps/la-crosse-upstream-basin.geojson) | [gauges](maps/la-crosse-gauges.geojson) | |
| Ohio | [basin](maps/ohio-pilot-upstream-basin.geojson) | [gauges](maps/ohio-pilot-gauges.geojson) | [pilot reach](maps/ohio-pilot-reach.geojson) |
| Omaha and Council Bluffs | [basin](maps/omaha-upstream-basin.geojson) | [gauges](maps/omaha-gauges.geojson) | |

The maps are for display, not analysis. Basins are built from whole USGS Watershed Boundary Dataset units and simplified, so they approximate the true drainage area. All data comes from public US government sources (USGS, NWS, USACE) and Natural Earth.

## Conventions

- **Sources and dates:** each page starts with its sources and the date they were checked.
- **Newer wins:** newer information overrides older.
- **Changes:** go through pull requests, so they get a review.
