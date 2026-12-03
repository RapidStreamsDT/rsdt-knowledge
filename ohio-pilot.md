# Ohio River: Cannelton to Newburgh, April 2025

*Sources: USGS Water Data API and NWS National Water Prediction Service API (checked 2026-12-03); USGS Watershed Boundary Dataset (checked 2026-12-03); Natural Earth 10m rivers v5.1.2.*

## Maps

- [Pilot reach](maps/ohio-pilot-reach.geojson): the Ohio River from Cannelton Locks and Dam (river mile 720.7) to Newburgh Locks and Dam, about 55 river miles. Coarse centerline; it stops about 1.5 km short of Newburgh.
- [Upstream basin](maps/ohio-pilot-upstream-basin.geojson): USGS watersheds draining to the reach (ten HUC4 units plus parts of HUC4 0514). Approximate: the last unit (HUC8 05140201) runs somewhat below Newburgh.
- [Gauges](maps/ohio-pilot-gauges.geojson): 9 gauges from Louisville to Uniontown. Click a marker for its IDs and its April 2025 peak.

## Why this site

- **Event:** the April 2025 flood. Newburgh crested at 50.68 ft on 2025-04-11.
- **Satellite coverage:** the flood occurred during SWOT and OPERA operations, so it can test SWOT assimilation and be checked against satellite flood extent.
- **Heritage:** this reach was the US site of FloodDAM-DT, a joint CNES and NASA flood digital twin effort that ended with a live demonstration in June 2024.
- **River type:** dam-controlled navigation river. Cannelton has an 88 MW run-of-river hydropower plant.

## Observations

| Gauge | IDs | April 2025 peak | Note |
|---|---|---|---|
| Ohio River at Louisville, KY | USGS 03294500 | 712,000 cfs daily, 04-09 | Upstream mainstem flow |
| Ohio River at Cannelton Dam | USGS 03303280, NWS CNNI3 | 784,000 cfs daily, 51.05 ft, 04-10 | Only Ohio River flow record inside the reach |
| Ohio River at Owensboro, KY | USGS 03303502, NWS OWBK2 | 47.72 ft, 04-11 | Mid-reach water level |
| Ohio River at Newburgh Locks and Dam | USGS 03304300, NWS NBGI3 | 50.68 ft, 04-11 | End of the reach; water level only |
| Green River at Lock 1, Spottsville, KY | USGS 03321500, NWS SPTK2 | 101,000 cfs daily, 04-15 | Joins below Newburgh |
| Ohio River at Evansville, IN | USGS 03322000, NWS EVVI3 | 47.74 ft, 04-12 | Below the reach |

The maps file also lists Tell City (NWS only), Henderson and Uniontown. Daily values are daily means; others are instantaneous.
