// /lib/types.ts
export interface IsochroneLayer {
  geojson: GeoJSON.FeatureCollection;
  travelMinutes: number;
  origin: [number, number];
}

export interface SchoolDistrict {
  id: string;
  name: string;
  rating: number; // 1-10
  geometry: GeoJSON.Geometry;
}

export interface MapFilters {
  showIsochrone: boolean;
  showSchoolDistricts: boolean;
  showIntersection: boolean;
  minSchoolRating: number; // 1-10 slider
}
