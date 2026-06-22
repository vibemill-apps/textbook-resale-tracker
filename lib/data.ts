export type MetricKey = "listings" | "bestOffer" | "trend";

export interface Marketplace {
  id: string;
  name: string;
  listings: number;
  bestOffer: number; // in dollars
  trend: number; // percentage change (positive = up)
  color: string; // base color for the region
  pathData: string; // SVG path for the region shape
  transform?: string; // optional transform
}

export const marketplaces: Marketplace[] = [
  {
    id: "amazon",
    name: "Amazon",
    listings: 12,
    bestOffer: 145.5,
    trend: 8.2,
    color: "#f97316",
    pathData: "M 100,80 L 220,80 L 220,200 L 100,200 Z",
    transform: "translate(20,20)",
  },
  {
    id: "chegg",
    name: "Chegg",
    listings: 8,
    bestOffer: 89.99,
    trend: -3.5,
    color: "#22c55e",
    pathData: "M 300,80 L 420,80 L 420,200 L 300,200 Z",
    transform: "translate(10,30)",
  },
  {
    id: "viatext",
    name: "ViaText",
    listings: 5,
    bestOffer: 62.0,
    trend: 12.1,
    color: "#a855f7",
    pathData: "M 500,80 L 620,80 L 620,200 L 500,200 Z",
    transform: "translate(0,10)",
  },
  {
    id: "thriftbooks",
    name: "ThriftBooks",
    listings: 15,
    bestOffer: 210.75,
    trend: -1.2,
    color: "#3b82f6",
    pathData: "M 100,280 L 220,280 L 220,400 L 100,400 Z",
    transform: "translate(20,-10)",
  },
  {
    id: "facebook",
    name: "Facebook Marketplace",
    listings: 20,
    bestOffer: 340.0,
    trend: 5.8,
    color: "#ec4899",
    pathData: "M 300,280 L 420,280 L 420,400 L 300,400 Z",
    transform: "translate(10,0)",
  },
];

/** Get the numeric value for a given metric */
export function getMetricValue(m: Marketplace, metric: MetricKey): number {
  switch (metric) {
    case "listings":
      return m.listings;
    case "bestOffer":
      return m.bestOffer;
    case "trend":
      return m.trend;
  }
}

/** Compute a color intensity based on metric value across all marketplaces */
export function getMetricColor(
  marketplace: Marketplace,
  metric: MetricKey
): string {
  const values = marketplaces.map((m) => getMetricValue(m, metric));
  const min = Math.min(...values);
  const max = Math.max(...values);
  const val = getMetricValue(marketplace, metric);
  // Normalize 0..1, but handle edge case where min==max
  const normalized = max === min ? 0.5 : (val - min) / (max - min);
  // Interpolate between light and dark shade of the base color
  // We'll use a simple opacity approach: base color with varying opacity
  const alpha = 0.3 + normalized * 0.7; // 0.3 to 1.0
  // Convert hex to rgba
  const hex = marketplace.color;
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
// hmm
// idk
// trying
