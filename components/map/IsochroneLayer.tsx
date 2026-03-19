"use client";

import { useState, useEffect } from "react";
import { Source, Layer } from "react-map-gl";
import { ISOCHRONE_ORIGIN, ISOCHRONE_MINUTES } from "@/lib/constants";
import { isochroneFillStyle, isochroneLineStyle } from "./mapStyles";

interface IsochroneLayerProps {
  visible: boolean;
  onIsochroneLoad?: (geojson: GeoJSON.FeatureCollection) => void;
}

export default function IsochroneLayer({
  visible,
  onIsochroneLoad,
}: IsochroneLayerProps) {
  const [geojson, setGeojson] = useState<GeoJSON.FeatureCollection | null>(
    null
  );
  const [error, setError] = useState(false);

  useEffect(() => {
    const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
    if (!token) {
      console.error("Missing NEXT_PUBLIC_MAPBOX_TOKEN");
      setError(true);
      return;
    }

    const [lon, lat] = ISOCHRONE_ORIGIN;
    const url = `https://api.mapbox.com/isochrone/v1/mapbox/transit/${lon},${lat}?contours_minutes=${ISOCHRONE_MINUTES}&polygons=true&access_token=${token}`;

    let cancelled = false;

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`Isochrone API ${res.status}`);
        return res.json();
      })
      .then((data: GeoJSON.FeatureCollection) => {
        if (cancelled) return;
        setGeojson(data);
        onIsochroneLoad?.(data);
      })
      .catch((err) => {
        if (cancelled) return;
        console.error("Isochrone fetch failed:", err);
        setError(true);
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!visible || !geojson || error) return null;

  return (
    <Source id="isochrone" type="geojson" data={geojson}>
      <Layer {...isochroneFillStyle} />
      <Layer {...isochroneLineStyle} />
    </Source>
  );
}
