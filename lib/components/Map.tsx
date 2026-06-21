"use client";

import { marketplaces, MetricKey, getMetricColor } from "@/lib/data";

interface MapProps {
  activeMetric: MetricKey;
  selectedRegion: string | null;
  onSelectRegion: (id: string) => void;
}

export default function Map({
  activeMetric,
  selectedRegion,
  onSelectRegion,
}: MapProps) {
  return (
    <svg
      viewBox="0 0 700 500"
      className="w-full h-full"
      preserveAspectRatio="xMidYMid meet"
    >
      {/* Background */}
      <rect width="700" height="500" fill="#1e1b4b" rx="8" />
      {/* Decorative grid lines */}
      {Array.from({ length: 10 }).map((_, i) => (
        <line
          key={`h${i}`}
          x1={0}
          y1={i * 50}
          x2={700}
          y2={i * 50}
          stroke="#2e2b5b"
          strokeWidth="0.5"
        />
      ))}
      {Array.from({ length: 14 }).map((_, i) => (
        <line
          key={`v${i}`}
          x1={i * 50}
          y1={0}
          x2={i * 50}
          y2={500}
          stroke="#2e2b5b"
          strokeWidth="0.5"
        />
      ))}
      {/* Regions */}
      {marketplaces.map((m) => {
        const fillColor = getMetricColor(m, activeMetric);
        const isSelected = selectedRegion === m.id;
        const strokeColor = isSelected ? "#ffffff" : "#4b5563";
        const strokeWidth = isSelected ? 3 : 1.5;
        return (
          <g
            key={m.id}
            transform={m.transform || ""}
            onClick={() => onSelectRegion(m.id)}
            onMouseEnter={(e) => {
              const target = e.currentTarget.querySelector("path");
              if (target) target.style.filter = "brightness(1.2)";
            }}
            onMouseLeave={(e) => {
              const target = e.currentTarget.querySelector("path");
              if (target) target.style.filter = "none";
            }}
            style={{ cursor: "pointer" }}
          >
            <path
              d={m.pathData}
              fill={fillColor}
              stroke={strokeColor}
              strokeWidth={strokeWidth}
              strokeLinejoin="round"
            />
            <text
              x={0}
              y={0}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="white"
              fontSize="14"
              fontWeight="bold"
              style={{ pointerEvents: "none" }}
              // approximate center of each rectangle (since we used fixed rects)
              transform="translate(160,140)"
            >
              {m.name}
            </text>
          </g>
        );
      })}
      {/* Legend hint */}
      <text
        x={350}
        y={480}
        textAnchor="middle"
        fill="#9ca3af"
        fontSize="12"
      >
        Color intensity reflects {activeMetric === "listings" ? "number of listings" : activeMetric === "bestOffer" ? "best offer ($)" : "trend (%)"}
      </text>
    </svg>
  );
}
