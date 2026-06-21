"use client";

import { useState } from "react";
import { marketplaces, MetricKey, getMetricValue } from "@/lib/data";
import Map from "@/lib/components/Map";
import SidePanel from "@/lib/components/SidePanel";

export default function Home() {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [activeMetric, setActiveMetric] = useState<MetricKey>("listings");

  const selectedMarketplace = marketplaces.find(
    (m) => m.id === selectedRegion
  );

  return (
    <main className="flex flex-col h-screen bg-gray-1050 text-white">
      {/* Minimal header */}
      <header className="flex items-center justify-between px-6 py-3 border-b border-gray-800">
        <h1 className="text-xl font-bold tracking-tight">
          Textbook Resale Tracker
        </h1>
        <div className="flex gap-2 text-sm">
          {(["listings", "bestOffer", "trend"] as MetricKey[]).map(
            (metric) => (
              <button
                key={metric}
                onClick={() => setActiveMetric(metric)}
                className={`px-3 py-1 rounded-full transition-colors ${
                  activeMetric === metric
                    ? "bg-indigo-600 text-white"
                    : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                }`}
              >
                {metric === "listings"
                  ? "Listings"
                  : metric === "bestOffer"
                  ? "Best Offer"
                  : "Trend"}
              </button>
            )
          )}
        </div>
      </header>

      {/* Map + Side Panel */}
      <div className="flex flex-1 overflow-hidden">
        <div className="flex-1 relative">
          <Map
            activeMetric={activeMetric}
            selectedRegion={selectedRegion}
            onSelectRegion={setSelectedRegion}
          />
        </div>
        <aside className="w-80 bg-gray-900 border-l border-gray-800 p-4 overflow-y-auto">
          <SidePanel marketplace={selectedMarketplace ?? null} />
        </aside>
      </div>
    </main>
  );
}
// tweak
// fix later
