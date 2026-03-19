import type { FillLayer, LineLayer } from "react-map-gl";

export const isochroneFillStyle: Omit<FillLayer, "source"> = {
  id: "isochrone-fill",
  type: "fill",
  paint: {
    "fill-color": "rgba(66, 133, 244, 0.15)",
  },
};

export const isochroneLineStyle: Omit<LineLayer, "source"> = {
  id: "isochrone-line",
  type: "line",
  paint: {
    "line-color": "#4285F4",
    "line-width": 2,
  },
};
