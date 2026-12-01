/**
 * Colour ramps for the breakdown bars: each family has two ends per theme (strongest, lightest) as
 * CSS variables on `.vb` (vb.css), and `ramp(fam, i, n)` mixes shade i of n evenly between them in
 * oklab, so any number of categories gets distinct shades of one family and none falls to grey.
 */
export type RampFamily = 'pa' | 'pb' | 'pc' | 'pn';

export const ramp = (fam: RampFamily, i: number, n: number): string => {
  const count = Math.max(1, Math.floor(n));
  const t = count < 2 ? 0 : Math.min(Math.max(i, 0), count - 1) / (count - 1);
  if (t === 0) return `var(--${fam}-0)`;
  if (t === 1) return `var(--${fam}-1)`;
  return `color-mix(in oklab, var(--${fam}-0) ${((1 - t) * 100).toFixed(1)}%, var(--${fam}-1))`;
};

/** Plum, petrol, umber and navy ramps; `n` defaults to 4 shades. */
export const rkA = (i: number, n = 4) => ramp('pa', i, n);
export const rkB = (i: number, n = 4) => ramp('pb', i, n);
export const rkC = (i: number, n = 4) => ramp('pc', i, n);
export const rkN = (i: number, n = 4) => ramp('pn', i, n);
