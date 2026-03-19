# Subagent 2 Complete — Isochrone Layer

## Files created

- `components/map/MapContainer.tsx` — Full-screen map with sidebar, filter state, and child layer slots
- `components/map/IsochroneLayer.tsx` — Fetches Mapbox Isochrone API and renders fill+line layers
- `components/map/mapStyles.ts` — Reusable Mapbox GL layer style objects

## Details

- MapContainer manages `MapFilters` state and passes it to Sidebar, IsochroneLayer, SchoolLayer, and IntersectionLayer
- IsochroneLayer calls `GET /isochrone/v1/mapbox/transit/{lon},{lat}?contours_minutes=60&polygons=true` on mount
- Isochrone rendered as semi-transparent blue fill (rgba 66,133,244,0.15) with solid blue border (#4285F4, width 2)
- Layer IDs: `isochrone-fill`, `isochrone-line`
- GeoJSON data exposed to parent via `onIsochroneLoad` callback for intersection computation
