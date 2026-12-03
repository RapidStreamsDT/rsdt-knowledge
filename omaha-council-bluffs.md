# Omaha, NE and Council Bluffs, IA: Missouri River floods

*Sources: USGS Water Data API and NWS National Water Prediction Service API (checked 2026-12-03); USGS Watershed Boundary Dataset (checked 2026-12-03).*

Levee-protected cities on the Missouri River, with three recent floods of different kinds: 2011 (long-lasting high releases from upstream reservoirs), 2019 (March snowmelt and rain, with tributary floods) and 2024 (June).

## Maps

- [Upstream basin](maps/omaha-upstream-basin.geojson): the 17 USGS HUC4 watersheds of the Missouri basin above Omaha, from the Montana headwaters through the Dakotas. Approximate: HUC4 1023 runs somewhat below the Omaha gauge.
- [Gauges](maps/omaha-gauges.geojson): 9 gauges from Decatur to Plattsmouth. Click a marker for its IDs and its flood peaks.

## Observations

| Gauge | IDs | Peaks | Note |
|---|---|---|---|
| Missouri River at Omaha, NE | USGS 06610000, NWS OMHN1 | 2011: 212,000 cfs daily, 36.29 ft; 2019: 188,000 cfs, 34.4 ft; 2024: 155,000 cfs, 32.77 ft | Flow and water level at the cities |
| Missouri River at Decatur, NE | USGS 06601200 | 189,000 / 151,000 / 152,000 cfs daily (2011 / 2019 / 2024) | Upstream mainstem flow |
| Boyer River at Logan, IA | USGS 06609500, NWS LGNI4 | 27,400 cfs daily, 2019-03-14 | Iowa tributary joining above Omaha |
| Platte River at Louisville, NE | USGS 06805500, NWS LOUN1 | 219,000 cfs daily, 2019-03-16 | Joins below Omaha; in 2019 it carried more than the Missouri at Omaha |
| Missouri River at Plattsmouth, NE | USGS 06805600, NWS PTMN1 | Record 40.62 ft, 2019-03-16 | Below the Platte confluence |

The maps file also lists Blair, two newer Omaha-area stage gauges (Highway 92 and Highway 370) and the Elkhorn River at Waterloo.
