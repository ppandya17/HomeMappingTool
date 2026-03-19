"use client";

import { useState, useCallback } from "react";
import Map, { type MapLayerMouseEvent } from "react-map-gl";
import "mapbox-gl/dist/mapbox-gl.css";

import { MAPBOX_STYLE, DEFAULT_CENTER, DEFAULT_ZOOM } from "@/lib/constants";
import type { MapFilters } from "@/lib/types";

import IsochroneLayer from "./IsochroneLayer";
import SchoolLayer from "@/components/schools/SchoolLayer";
import Sidebar from "@/components/ui/Sidebar";
import IntersectionLayer from "@/components/ui/IntersectionLayer";
import Legend from "@/components/ui/Legend";

const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN!;

export interface HoverInfo {
  longitude: number;
  latitude: number;
  name: string;
  rating: number;
}

export default function MapContainer() {
  const [filters, setFilters] = useState<MapFilters>({
    showIsochrone: true,
    showSchoolDistricts: true,
    showIntersection: true,
    minSchoolRating: 7,
  });

  const [isochroneGeojson, setIsochroneGeojson] =
    useState<GeoJSON.FeatureCollection | null>(null);
  const [schoolGeojson, setSchoolGeojson] =
    useState<GeoJSON.FeatureCollection | null>(null);
  const [hoverInfo, setHoverInfo] = useState<HoverInfo | null>(null);

  const handleIsochroneLoad = useCallback(
    (geojson: GeoJSON.FeatureCollection) => {
      setIsochroneGeojson(geojson);
    },
    []
  );

  const handleSchoolDataLoad = useCallback(
    (geojson: GeoJSON.FeatureCollection) => {
      setSchoolGeojson(geojson);
    },
    []
  );

  const onMouseMove = useCallback((event: MapLayerMouseEvent) => {
    const feature = event.features?.[0];
    if (feature && feature.properties) {
      setHoverInfo({
        longitude: event.lngLat.lng,
        latitude: event.lngLat.lat,
        name: feature.properties.name,
        rating: feature.properties.rating,
      });
    } else {
      setHoverInfo(null);
    }
  }, []);

  const onMouseLeave = useCallback(() => {
    setHoverInfo(null);
  }, []);

  return (
    <div style={{ display: "flex", width: "100vw", height: "100vh" }}>
      <Sidebar filters={filters} setFilters={setFilters} />

      <div style={{ flex: 1, position: "relative" }}>
        <Map
          initialViewState={{
            longitude: DEFAULT_CENTER[0],
            latitude: DEFAULT_CENTER[1],
            zoom: DEFAULT_ZOOM,
          }}
          mapStyle={MAPBOX_STYLE}
          mapboxAccessToken={MAPBOX_TOKEN}
          style={{ width: "100%", height: "100%" }}
          interactiveLayerIds={["school-districts-fill"]}
          onMouseMove={onMouseMove}
          onMouseLeave={onMouseLeave}
        >
          <IsochroneLayer
            visible={filters.showIsochrone}
            onIsochroneLoad={handleIsochroneLoad}
          />
          <SchoolLayer
            visible={filters.showSchoolDistricts}
            minRating={filters.minSchoolRating}
            onSchoolDataLoad={handleSchoolDataLoad}
            hoverInfo={hoverInfo}
          />
          <IntersectionLayer
            isochroneGeojson={isochroneGeojson}
            schoolGeojson={schoolGeojson}
            filters={filters}
          />
        </Map>
        <Legend />
      </div>
    </div>
  );
}
