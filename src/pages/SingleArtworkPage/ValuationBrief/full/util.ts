/** Colour tokens and small helpers of the full valuation (no components). */
import { useLayoutEffect, RefObject, useState } from 'react';
import { useMediaQuery } from '@mui/material';

/** The app's colour names as the report's tokens. */
export const C = {
  secondary: 'var(--secondary)',
  warning: 'var(--warning)',
  invalid: 'var(--invalid)',
  primary: 'var(--primary)',
  border: 'var(--border)',
  block: 'var(--block)',
  card: 'var(--card)',
  mine: 'var(--mine)',
  alt: 'var(--alt)',
  tp: 'var(--tp)',
  ts: 'var(--ts)',
};

/** A colour with a hex alpha ("20" = 12.5%), as color-mix so it follows the theme. */
export const A = (c: string, hx: string) => `color-mix(in srgb, ${c} ${((parseInt(hx, 16) / 255) * 100).toFixed(1)}%, transparent)`;

/** Below 600 px: the app's isMobile breakpoint, reactive. */
export const useM = () => useMediaQuery('(max-width:599px)');

export const fmtN = (v: unknown) => {
  const n = Number(String(v).replace(/,/g, ''));
  return Number.isNaN(n) ? '' : n.toLocaleString('en-US');
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const fmtDate = (s?: string) => {
  if (!s) return '';
  const p = String(s).split('-');
  if (p.length === 3) return `${Number(p[2])} ${MONTHS[Number(p[1]) - 1]} ${p[0]}`;
  if (p.length === 2) return `${MONTHS[Number(p[1]) - 1]} ${p[0]}`;
  return p[0];
};

/** "acrylique sur papier" -> "Acrylique sur papier". */
export const cap = (s: unknown) => {
  const t = String(s ?? '').trim();
  return t ? t[0].toLocaleUpperCase() + t.slice(1) : '';
};

export const usdShort = (n: number) => (n >= 1e6 ? `$${(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `$${Math.round(n / 1e3)}K` : `$${n}`);

/** The start of a free-form date as YYYYMMDD (2026-10-09, 2025-10, 10 June 2004, Fall 2022, 2026); 0 when none. */
export const dateKey = (raw: unknown) => {
  const t = String(raw || '');
  const MO: Record<string, number> = { oct: 10, nov: 11, dec: 12, fal: 10, aut: 10, jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, spr: 4, sum: 7, win: 1 };
  let m = t.match(/\b((?:19|20)\d{2})-(\d{2})(?:-(\d{2}))?/);
  if (m) return Number(m[1]) * 1e4 + Number(m[2]) * 100 + Number(m[3] || 0);
  m = t.match(/(?:\b(\d{1,2})\s+)?([A-Za-z]{3})[a-z]*\.?\s+((?:19|20)\d{2})/);
  if (m && MO[m[2].toLowerCase()]) return Number(m[3]) * 1e4 + MO[m[2].toLowerCase()] * 100 + Number(m[1] || 0);
  m = t.match(/\b((?:19|20)\d{2})\b/);
  return m ? Number(m[1]) * 1e4 : 0;
};

export const byNewest =
  <T,>(f: (x: T) => unknown) =>
  (a: T, b: T) =>
    dateKey(f(b)) - dateKey(f(a));

/** Strip scripts and event handlers from backend HTML; links open in a new tab. */
export const safeHTML = (h: unknown) => {
  const d = new DOMParser().parseFromString(String(h || ''), 'text/html');
  d.querySelectorAll('script,iframe,object,embed,style').forEach((n) => n.remove());
  d.querySelectorAll('*').forEach((n) => {
    [...n.attributes].forEach((a) => {
      if (a.name.startsWith('on') || (a.name === 'href' && /^\s*javascript:/i.test(a.value))) n.removeAttribute(a.name);
    });
    if (n.tagName === 'A') {
      n.setAttribute('target', '_blank');
      n.setAttribute('rel', 'noopener noreferrer');
    }
  });
  return d.body.innerHTML;
};

/** Every how many columns a year axis can carry a label without overlap: the smallest of 1, 2, 5, 10
 * steps whose columns are at least `labelPx` wide together, from the axis' measured width. */
export const useLabelStep = (ref: RefObject<HTMLElement | null>, count: number, labelPx: number) => {
  const [width, setWidth] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    setWidth(el.clientWidth);
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  if (!count || !width) return count > 26 ? 5 : 1;
  const col = width / count;
  return [1, 2, 5, 10, 20].find((st) => col * st >= labelPx) || 20;
};
