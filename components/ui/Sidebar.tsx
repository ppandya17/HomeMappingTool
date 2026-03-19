"use client";

import type { MapFilters } from "@/lib/types";

interface SidebarProps {
  filters: MapFilters;
  setFilters: React.Dispatch<React.SetStateAction<MapFilters>>;
}

export default function Sidebar({ filters, setFilters }: SidebarProps) {
  const updateFilter = <K extends keyof MapFilters>(
    key: K,
    value: MapFilters[K]
  ) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <aside className="w-[280px] h-full bg-white shadow-lg z-10 overflow-y-auto flex-shrink-0 flex flex-col">
      {/* Header */}
      <div className="px-4 py-5 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">
          Home Mapping Tool
        </h2>
        <p className="text-xs text-gray-500 mt-1">
          Find your ideal neighborhood
        </p>
      </div>

      {/* Toggle Controls */}
      <div className="px-4 py-4 space-y-4 border-b border-gray-200">
        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
          Layers
        </h3>

        {/* Show Transit Zone */}
        <label className="flex items-center justify-between cursor-pointer group">
          <span className="text-sm text-gray-700 group-hover:text-gray-900">
            Show Transit Zone (60-min)
          </span>
          <div className="relative">
            <input
              type="checkbox"
              className="sr-only peer"
              checked={filters.showIsochrone}
              onChange={(e) => updateFilter("showIsochrone", e.target.checked)}
            />
            <div className="w-9 h-5 bg-gray-200 rounded-full peer-checked:bg-blue-500 transition-colors" />
            <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow peer-checked:translate-x-4 transition-transform" />
          </div>
        </label>

        {/* Show School Districts */}
        <label className="flex items-center justify-between cursor-pointer group">
          <span className="text-sm text-gray-700 group-hover:text-gray-900">
            Show School Districts
          </span>
          <div className="relative">
            <input
              type="checkbox"
              className="sr-only peer"
              checked={filters.showSchoolDistricts}
              onChange={(e) =>
                updateFilter("showSchoolDistricts", e.target.checked)
              }
            />
            <div className="w-9 h-5 bg-gray-200 rounded-full peer-checked:bg-blue-500 transition-colors" />
            <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow peer-checked:translate-x-4 transition-transform" />
          </div>
        </label>

        {/* Show Best Match Areas */}
        <label className="flex items-center justify-between cursor-pointer group">
          <span className="text-sm text-gray-700 group-hover:text-gray-900">
            Show Best Match Areas
          </span>
          <div className="relative">
            <input
              type="checkbox"
              className="sr-only peer"
              checked={filters.showIntersection}
              onChange={(e) =>
                updateFilter("showIntersection", e.target.checked)
              }
            />
            <div className="w-9 h-5 bg-gray-200 rounded-full peer-checked:bg-green-500 transition-colors" />
            <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow peer-checked:translate-x-4 transition-transform" />
          </div>
        </label>
      </div>

      {/* Rating Slider */}
      <div className="px-4 py-4 border-b border-gray-200">
        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
          School Filter
        </h3>
        <label className="block">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-700">Min School Rating</span>
            <span className="text-sm font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
              {filters.minSchoolRating}
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={10}
            step={1}
            value={filters.minSchoolRating}
            onChange={(e) =>
              updateFilter("minSchoolRating", Number(e.target.value))
            }
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-500"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>1</span>
            <span>5</span>
            <span>10</span>
          </div>
        </label>
      </div>

      {/* Legend */}
      <div className="px-4 py-4">
        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
          Legend
        </h3>

        {/* School Rating Color Scale */}
        <p className="text-xs font-medium text-gray-600 mb-2">
          School District Ratings
        </p>
        <div className="space-y-1.5 mb-4">
          <div className="flex items-center gap-2">
            <span className="w-4 h-3 rounded-sm inline-block bg-green-500" />
            <span className="text-xs text-gray-600">8 - 10 (Excellent)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-4 h-3 rounded-sm inline-block bg-yellow-400" />
            <span className="text-xs text-gray-600">6 - 7 (Good)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-4 h-3 rounded-sm inline-block bg-orange-400" />
            <span className="text-xs text-gray-600">4 - 5 (Average)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-4 h-3 rounded-sm inline-block bg-red-500" />
            <span className="text-xs text-gray-600">1 - 3 (Below Avg)</span>
          </div>
        </div>

        {/* Layer Colors */}
        <p className="text-xs font-medium text-gray-600 mb-2">Map Layers</p>
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="w-4 h-3 rounded-sm inline-block bg-blue-400 opacity-60" />
            <span className="text-xs text-gray-600">Transit Zone</span>
          </div>
          <div className="flex items-center gap-2">
            <span
              className="w-4 h-3 rounded-sm inline-block"
              style={{ backgroundColor: "#22c55e", opacity: 0.5 }}
            />
            <span className="text-xs text-gray-600">Best Match Area</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
