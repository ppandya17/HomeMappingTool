"use client";

import { useMemo } from "react";
import { Source, Layer } from "react-map-gl";
import * as turf from "@turf/turf";
import type { MapFilters } from "@/lib/types";

interface IntersectionLayerProps {
  isochroneGeojson: GeoJSON.FeatureCollection | null;
  schoolGeojson: GeoJSON.FeatureCollection | null;
  filters: MapFilters;
}

export default function IntersectionLayer({
  isochroneGeojson,
  schoolGeojson,
  filters,
}: IntersectionLayerProps) {
  const intersectionGeojson = useMemo(() => {
    if (!isochroneGeojson || !schoolGeojson) return null;

    // Get the first isochrone polygon feature
    const isoFeature = isochroneGeojson.features[0];
    if (!isoFeature) return null;

    const intersections: GeoJSON.Feature[] = [];

    for (const feature of schoolGeojson.features) {
      const rating = feature.properties?.rating ?? 0;
      if (rating < filters.minSchoolRating) continue;

      try {
        const intersection = turf.intersect(
          turf.featureCollection([
            isoFeature as GeoJSON.Feature<GeoJSON.Polygon | GeoJSON.MultiPolygon>,
            feature as GeoJSON.Feature<GeoJSON.Polygon | GeoJSON.MultiPolygon>,
          ])
        );

        if (intersection) {
          intersection.properties = {
            ...feature.properties,
            intersectionArea: true,
          };
          intersections.push(intersection as GeoJSON.Feature);
        }
      } catch {
        // Skip features that fail intersection (e.g. invalid geometries)
        continue;
      }
    }

    return {
      type: "FeatureCollection" as const,
      features: intersections,
    };
  }, [isochroneGeojson, schoolGeojson, filters.minSchoolRating]);

  if (
    !filters.showIntersection ||
    !intersectionGeojson ||
    intersectionGeojson.features.length === 0
  ) {
    return null;
  }

  return (
    <Source id="intersection-source" type="geojson" data={intersectionGeojson}>
      <Layer
        id="intersection-fill"
        type="fill"
        paint={{
          "fill-color": "#22c55e",
          "fill-opacity": 0.3,
        }}
      />
      <Layer
        id="intersection-line"
        type="line"
        paint={{
          "line-color": "#16a34a",
          "line-width": 2,
        }}
      />
    </Source>
  );
}
