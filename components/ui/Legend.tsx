"use client";

export default function Legend() {
  return (
    <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm rounded-lg shadow-md px-3 py-2.5 z-10 text-xs">
      <p className="font-semibold text-gray-700 mb-1.5">Legend</p>

      {/* Layer colors */}
      <div className="space-y-1 mb-2">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-2.5 rounded-sm inline-block bg-blue-400 opacity-60" />
          <span className="text-gray-600">Transit zone</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span
            className="w-3 h-2.5 rounded-sm inline-block"
            style={{ backgroundColor: "#22c55e", opacity: 0.5 }}
          />
          <span className="text-gray-600">Best match area</span>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-200 my-1.5" />

      {/* District rating scale */}
      <p className="font-medium text-gray-500 mb-1">District ratings</p>
      <div className="space-y-0.5">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-2.5 rounded-sm inline-block bg-green-500" />
          <span className="text-gray-600">8-10</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-2.5 rounded-sm inline-block bg-yellow-400" />
          <span className="text-gray-600">6-7</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-2.5 rounded-sm inline-block bg-orange-400" />
          <span className="text-gray-600">4-5</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-2.5 rounded-sm inline-block bg-red-500" />
          <span className="text-gray-600">1-3</span>
        </div>
      </div>
    </div>
  );
}
