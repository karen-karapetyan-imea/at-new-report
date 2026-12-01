/** Number formatting and small chart helpers for the valuation brief (ported from the report page). */

export const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;

/** Short money: $2.94M, $53K, $4.5K, $870. */
export const k = (n: null | number | undefined): string => {
  if (n == null || !Number.isFinite(n)) return '–';
  if (n >= 1e6) return `$${(n / 1e6).toFixed(2).replace(/\.?0+$/, '')}M`;
  if (n >= 2e4) return `$${Math.round(n / 1e3)}K`;
  if (n >= 1e3) return `$${(n / 1e3).toFixed(1).replace(/\.0$/, '')}K`;
  return `$${Math.round(n)}`;
};

/** The first number in a string ("$41,275" -> 41275), null without one. */
export const num = (s: unknown): null | number => {
  const m = String(s ?? '')
    .replace(/,/g, '')
    .match(/\d+(\.\d+)?/);
  return m ? Number(m[0]) : null;
};

export const median = (values: number[]): null | number => {
  const s = [...values].sort((x, y) => x - y);
  const h = s.length >> 1;
  if (!s.length) return null;
  return s.length % 2 ? s[h] : (s[h - 1] + s[h]) / 2;
};

export const capFirst = (t: string) => (t ? t[0].toUpperCase() + t.slice(1) : t);

/** Pronoun forms for the artist: possessive, capitalised possessive, object. */
export type Pronoun = { p: string; P: string; o: string };
export const pronounOf = (pronoun?: string): Pronoun =>
  ({
    her: { p: 'her', P: 'Her', o: 'her' },
    his: { p: 'his', P: 'His', o: 'him' },
  })[pronoun || ''] || { p: 'their', P: 'Their', o: 'them' };

/** Round axis ticks between lo and hi, about n of them. */
export const niceTicks = (lo: number, hi: number, n: number): number[] => {
  const raw = (hi - lo) / (n + 1);
  const p = Math.pow(10, Math.floor(Math.log10(raw)));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * p).find((x) => x >= raw) || raw;
  const out: number[] = [];
  for (let v = Math.ceil(lo / step) * step; v < hi; v += step) if (v > lo) out.push(v);
  return out;
};

type Point = [number, number];

/** A monotone cubic through the points (Fritsch-Butland tangents): it never bulges past a value. */
const curveSegments = (P: Point[]): string => {
  const n = P.length;
  if (n < 2) return '';
  const m: number[] = [];
  for (let i = 0; i < n - 1; i++) m.push((P[i + 1][1] - P[i][1]) / (P[i + 1][0] - P[i][0]));
  const t = P.map((_, i) => {
    if (i === 0) return m[0];
    if (i === n - 1) return m[n - 2];
    return m[i - 1] * m[i] <= 0 ? 0 : 2 / (1 / m[i - 1] + 1 / m[i]);
  });
  let d = '';
  for (let i = 0; i < n - 1; i++) {
    const dx = P[i + 1][0] - P[i][0];
    d += ` C${(P[i][0] + dx / 3).toFixed(2)},${(P[i][1] + (t[i] * dx) / 3).toFixed(2)} ${(P[i + 1][0] - dx / 3).toFixed(2)},${(P[i + 1][1] - (t[i + 1] * dx) / 3).toFixed(2)} ${P[i + 1][0].toFixed(2)},${P[i + 1][1].toFixed(2)}`;
  }
  return d;
};

export const smoothLine = (P: Point[]) =>
  P.length ? `M${P[0][0].toFixed(2)},${P[0][1].toFixed(2)}${curveSegments(P)}` : '';

export const smoothBand = (upper: Point[], lower: Point[]) => {
  const r = [...lower].reverse();
  return `${smoothLine(upper)} L${r[0][0].toFixed(2)},${r[0][1].toFixed(2)}${curveSegments(r)} Z`;
};
