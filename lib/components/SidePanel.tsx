"use client";

import { Marketplace } from "@/lib/data";

interface SidePanelProps {
  marketplace: Marketplace | null;
}

export default function SidePanel({ marketplace }: SidePanelProps) {
  if (!marketplace) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        <p className="text-center">Click a marketplace on the map to see details.</p>
      </div>
    );
  }

  // Mini-chart: simple horizontal bar showing listings vs bestOffer (scaled)
  const maxListings = 25;
  const maxOffer = 400;
  const listingsWidth = (marketplace.listings / maxListings) * 100;
  const offerWidth = (marketplace.bestOffer / maxOffer) * 100;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold" style={{ color: marketplace.color }}>
        {marketplace.name}
      </h2>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gray-800 rounded-lg p-3">
          <p className="text-sm text-gray-400">Listings</p>
          <p className="text-2xl font-semibold">{marketplace.listings}</p>
        </div>
        <div className="bg-gray-800 rounded-lg p-3">
          <p className="text-sm text-gray-400">Best Offer</p>
          <p className="text-2xl font-semibold">${marketplace.bestOffer.toFixed(2)}</p>
        </div>
        <div className="bg-gray-800 rounded-lg p-3">
          <p className="text-sm text-gray-400">Avg Price</p>
          <p className="text-2xl font-semibold">
            ${(marketplace.bestOffer / marketplace.listings).toFixed(2)}
          </p>
        </div>
        <div className="bg-gray-800 rounded-lg p-3">
          <p className="text-sm text-gray-400">Trend</p>
          <p
            className={`text-2xl font-semibold ${
              marketplace.trend >= 0 ? "text-green-400" : "text-red-400"
            }`}
          >
            {marketplace.trend >= 0 ? "+" : ""}
            {marketplace.trend.toFixed(1)}%
          </p>
        </div>
      </div>

      {/* Mini-chart: two horizontal bars */}
      <div className="space-y-2">
        <p className="text-sm text-gray-400">Listings (bar width relative to max)</p>
        <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${listingsWidth}%`,
              backgroundColor: marketplace.color,
            }}
          />
        </div>
        <p className="text-sm text-gray-400">Best Offer ($)</p>
        <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${offerWidth}%`,
              backgroundColor: marketplace.color,
              opacity: 0.7,
            }}
          />
        </div>
      </div>

      {/* Trend arrow */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-400">Trend direction:</span>
        <span
          className={`text-lg ${
            marketplace.trend >= 0 ? "text-green-400" : "text-red-400"
          }`}
        >
          {marketplace.trend >= 0 ? "▲" : "▼"}
        </span>
      </div>
    </div>
  );
}
