import type { PredictionGroupKey, SeriesGroupKey, SaleGroupKey, ChartDatum } from './types';

// ── Colors (same in light and dark themes) ──────────────────────────────────
export const C = {
  sameArtwork: '#A855F7', // animated link: same artwork → current artwork
  pessimistic: '#EF4770',
  optimistic: '#11B886',
  comparable: '#14B8A6',
  standard: '#8B5CF6',
  private: '#4C6EF5',
  auction: '#F59E0B',
  today: '#febf06',
} as const;

// ── Groups ───────────────────────────────────────────────────────────────────
export const SALE_GROUPS: {
  field: 'auctionSales' | 'comparableSales' | 'privateSales';
  key: SaleGroupKey;
  label: string;
  color: string;
}[] = [
  { field: 'privateSales', label: 'Private Sale', color: C.private, key: 'private' },
  { field: 'auctionSales', label: 'Auction Sale', color: C.auction, key: 'auction' },
  { field: 'comparableSales', label: 'Comparable Sale', color: C.comparable, key: 'comparable' },
];

export const PREDICTION_GROUPS: {
  field: keyof Pick<
    ChartDatum,
    'atOptimisticPrediction' | 'atPessimisticPrediction' | 'atStandardPrediction'
  >;
  key: PredictionGroupKey;
  label: string;
  color: string;
}[] = [
  { field: 'atPessimisticPrediction', label: 'Conservative', color: C.pessimistic, key: 'pessimistic' },
  { field: 'atStandardPrediction', label: 'Objective', color: C.standard, key: 'standard' },
  { field: 'atOptimisticPrediction', color: C.optimistic, label: 'Optimistic', key: 'optimistic' },
];

// ── Legend layout ──────────────────────────────────────────────────────────────
export type LegendButton = {
  group: SeriesGroupKey;
  label: string;
  color: string;
};

export const HISTORICAL_LEGEND: LegendButton[] = SALE_GROUPS.map(({ label, color, key }) => ({
  group: key,
  label,
  color,
}));

export const PREDICTIVE_LEGEND: LegendButton[] = PREDICTION_GROUPS.map(({ label, color, key }) => ({
  group: key,
  label,
  color,
}));

// ── Geometry / zoom ──────────────────────────────────────────────────────────
export const YEAR_MS = 365.25 * 24 * 60 * 60 * 1000;
// Narrowest historical window the user can zoom into.
export const MIN_ZOOM_SPAN_MS = YEAR_MS;
// Share of the plot width taken by the historical (zoomable) zone.
export const HISTORICAL_WIDTH_RATIO = 0.58;

// ── Formatters ───────────────────────────────────────────────────────────────
export function formatAxisCurrency(value: number): string {
  return `$${value.toLocaleString('en-US')}`;
}

// Stable pseudo-random number in [0, 1) derived from a string.
export function hashToUnit(value: string): number {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0) / 4294967296;
}
