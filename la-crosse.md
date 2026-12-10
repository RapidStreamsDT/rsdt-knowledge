# La Crosse, WI: April 2023 snowmelt flood

*Sources: NWS La Crosse event page https://www.weather.gov/arx/flood2023; USGS Water Data API, NWS National Water Prediction Service API and USACE CWMS Data API (all checked 2026-12-03); USGS Watershed Boundary Dataset (checked 2026-12-03); FEMA OpenFEMA NFIP Redacted Claims v3, https://www.fema.gov/api/open/v3/NfipClaims (checked 2026-12-10).*

## Maps

- **[Story map](https://rapidstreamsdt.github.io/rsdt-knowledge/stories/la-crosse/):** a guided tour of the flood with pre-zoomed views and gauge charts.
- [Upstream basin](maps/la-crosse-upstream-basin.geojson): the five USGS HUC4 watersheds (0701 to 0705) that drain to the Mississippi at La Crosse. Approximate: built from whole watersheds and simplified for display. HUC4 0704 also includes the Root River, which joins just below La Crosse.
- [Gauges](maps/la-crosse-gauges.geojson): 10 river gauges from Winona to below La Crosse. Click a marker for its USGS, NWS and Army Corps IDs and its 2023 peak.

## The event

- **Cause:**
  - Deep snowpack (about 4 to 8 in. of water equivalent) in the Mississippi headwaters and northern tributaries.
  - A colder-than-normal March, then a first half of April 4 to 9 °F above normal.
  - A wet April.
- **Timing:** flood stage reached around mid-April; crests April 24 to 28 from Lake City, MN to Guttenberg, IA; recession through the first half of May.
- **La Crosse (NWS LACW3):** crest 15.89 ft, first reached 2023-04-26 06:45 UTC and held for about 12 hours. Third highest on record (17.89 ft in 1965, 16.41 ft in 2001). Flood stage 12 ft, major 15.5 ft.
- **Impacts:** low-land flooding of parks, campsites, roads, boat houses, near-shore homes and docks. No damage total is published. Federal flood insurance records show 16 claims in La Crosse County, WI and Houston County, MN for losses dated April 1 to May 31, 2023, with about $137,000 in assessed damage and about $125,000 paid. That counts insured losses only.

## Observations

| Series | Source | 2023 peak | Use |
|---|---|---|---|
| Lock and Dam 7 outflow (just above La Crosse, above the Black River mouth) | USACE CWMS, `LockDam_07.Flow-Out.Inst.~15Minutes.0.best`, office MVP | 215,078 cfs (about 6,090 m³/s), 04-26 | Mainstem flow at La Crosse |
| La Crosse stage | USACE CWMS `LaCrosse.Stage.Inst.15Minutes.0.rev`; NWS LACW3 (also archived by Iowa Environmental Mesonet) | 15.89 ft, 04-26 | Water level at La Crosse |
| Mississippi at Winona | USGS 05378500 (daily) | 203,000 cfs (5,748 m³/s), 04-25 | Nearest USGS mainstem flow; agrees with Lock and Dam 6 outflow within about 2% |
| Lock and Dam 8 outflow (below La Crosse) | USACE CWMS | 214,480 cfs, 04-27 | Below the Black, La Crosse and Root confluences |
| Black River near Galesville | USGS 05382000 (2,080 mi²) | 34,300 cfs, 04-22 | Tributary inflow entering at La Crosse; peaked four days before the mainstem |
| La Crosse River near La Crosse | USGS 05383075 (471 mi²) | 1,150 cfs (33 m³/s), 04-20 | Small tributary only |

Notes:
- **No USGS mainstem flow at La Crosse:** USGS 05383500 (Mississippi at La Crosse, linked to LACW3) has no discharge after 1969. Mainstem flow at La Crosse comes from the Army Corps.
- **Time zone:** CWMS timestamps are epoch milliseconds in UTC, even though the response header says US/Central.

## Modeling notes

- **Land model domain:** must cover the basin upstream of La Crosse (see the map): the Mississippi headwaters plus the Minnesota, St. Croix, Chippewa and Black rivers. The Wisconsin and Root rivers join below La Crosse.
- **Snow:** this is a snowmelt event, so snow physics and spin-up through winter 2022 to 2023 matter most. Start the run no later than 2020 to 2021.
- **No SWOT test here:** April 2023 predates SWOT's science orbit (2023-07-21), so this site cannot test SWOT assimilation.
