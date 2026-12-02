export const SOURCES = {
  auction: 'Auction',
  marketplace: 'Marketplace',
  gallery: 'Gallery',
  verified: 'Verified sources',
  other: 'Other sources',
} as const;

export type Source = keyof typeof SOURCES;

export const sourceOf = (value: unknown, fallback: Source = 'other'): Source => {
  const source = String(value ?? '').trim().toLowerCase();
  return Object.hasOwn(SOURCES, source) ? (source as Source) : fallback;
};
