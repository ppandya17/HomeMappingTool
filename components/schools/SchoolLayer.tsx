"use client";

import { useState, useEffect, useMemo } from "react";
import { Source, Layer, Popup } from "react-map-gl";
import type { FillLayer, LineLayer } from "react-map-gl";
import type { FeatureCollection, Feature } from "geojson";
import { districtRatings, getRatingColor } from "@/lib/schoolRatings";

interface HoverInfo {
  longitude: number;
  latitude: number;
  name: string;
  rating: number;
}

interface SchoolLayerProps {
  visible: boolean;
  minRating?: number;
  onSchoolDataLoad?: (geojson: FeatureCollection) => void;
  hoverInfo?: HoverInfo | null;
}

export default function SchoolLayer({
  visible,
  minRating = 1,
  onSchoolDataLoad,
  hoverInfo,
}: SchoolLayerProps) {
  const [geojson, setGeojson] = useState<FeatureCollection | null>(null);

  useEffect(() => {
    fetch("/data/nj_school_districts.geojson")
      .then((res) => res.json())
      .then((data: FeatureCollection) => {
        const enriched: FeatureCollection = {
          type: "FeatureCollection",
          features: data.features.map((feature: Feature) => {
            const name = feature.properties?.name ?? "";
            const rating = districtRatings[name] ?? 0;
            return {
              ...feature,
              properties: {
                ...feature.properties,
                rating,
                color: getRatingColor(rating),
              },
            };
          }),
        };
        setGeojson(enriched);
        onSchoolDataLoad?.(enriched);
      })
      .catch((err) => {
        console.error("Failed to load school district data:", err);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredGeojson = useMemo(() => {
    if (!geojson) return null;
    return {
      ...geojson,
      features: geojson.features.filter(
        (f) => (f.properties?.rating ?? 0) >= minRating
      ),
    } as FeatureCollection;
  }, [geojson, minRating]);

  const fillColorExpression = useMemo(() => {
    const stops: (string | number)[] = [];
    for (const [name, rating] of Object.entries(districtRatings)) {
      stops.push(name, getRatingColor(rating));
    }
    return [
      "match",
      ["get", "name"],
      ...stops,
      "#888888",
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ] as any;
  }, []);

  const fillLayer: Omit<FillLayer, "source"> = {
    id: "school-districts-fill",
    type: "fill",
    paint: {
      "fill-color": fillColorExpression,
      "fill-opacity": 0.4,
    },
  };

  const lineLayer: Omit<LineLayer, "source"> = {
    id: "school-districts-line",
    type: "line",
    paint: {
      "line-color": "#374151",
      "line-width": 1.5,
    },
  };

  if (!visible || !filteredGeojson) return null;

  return (
    <>
      <Source id="school-districts" type="geojson" data={filteredGeojson}>
        <Layer {...fillLayer} />
        <Layer {...lineLayer} />
      </Source>
      {hoverInfo && (
        <Popup
          longitude={hoverInfo.longitude}
          latitude={hoverInfo.latitude}
          closeButton={false}
          closeOnClick={false}
          anchor="bottom"
          offset={5}
        >
          <div style={{ padding: "4px 8px", fontSize: 14 }}>
            <strong>{hoverInfo.name}</strong>
            <br />
            Rating: {hoverInfo.rating}/10
          </div>
        </Popup>
      )}
    </>
  );
}
