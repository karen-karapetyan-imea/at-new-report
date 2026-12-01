/**
 * Institutional research findings for the timeline and the all-findings list: every finding with its
 * year (or period), its key figure and direction, report and page. From `findings` (every selected
 * fact) when the valuation has it, else from the brief's cited sentences.
 */
export type Finding = {
  report?: string;
  cited: boolean;
  page?: number;
  url?: string;
  text: string;
  big: string;
  dir: number;
  id: string;
  li: number;
  a: number;
  b: number;
};

const short = (v: number) => {
  const a = Math.abs(v);
  return a >= 1e9 ? `$${Number((v / 1e9).toFixed(1))}B` : a >= 1e6 ? `$${Number((v / 1e6).toFixed(1))}M` : a >= 1e3 ? `$${Math.round(v / 1e3)}K` : `$${Math.round(v)}`;
};

/** The change, amount or share a sentence states, with its direction from the wording. */
const fromText = (t: string) => {
  const dn = t.match(/\b(?:fell|down|dropped|declined|contracted|decreased|lower)\b[^.;]{0,24}?(\d+(?:\.\d+)?)%/i);
  const up = t.match(/\b(?:rose|up|grew|increased|higher|gained)\b[^.;]{0,24}?(\d+(?:\.\d+)?)%/i);
  if (dn && (!up || (dn.index || 0) < (up.index || 0))) return { big: `−${dn[1]}%`, dir: -1 };
  if (up) return { big: `+${up[1]}%`, dir: 1 };
  const m = t.match(/(?:US)?\$\s?([\d,.]+)\s*(billion|million|bn|m)?/i);
  if (m) {
    let v = Number(m[1].replace(/,/g, ''));
    if (/^b/i.test(m[2] || '')) v *= 1e9;
    else if (/^m/i.test(m[2] || '')) v *= 1e6;
    if (v) return { big: short(v), dir: 0 };
  }
  const pc = t.match(/\b\d+(?:\.\d+)?%/);
  return { big: pc ? pc[0] : '', dir: 0 };
};

const figureOf = (f: any) => {
  const v = f.value;
  const u = String(f.unit || '').toLowerCase();
  const change = /change|growth/.test(f.metric || '');
  if (v == null || !u) return fromText(f.statement || '');
  // the reports store a fall as a positive change ("fell 8%": 8), so the wording sets the sign
  const said = fromText(f.statement || '').dir;
  const sign = v < 0 ? -1 : said || 1;
  if (u === '%') return change ? { big: `${sign < 0 ? '−' : '+'}${Math.abs(v)}%`, dir: sign } : { big: `${v}%`, dir: 0 };
  if (u.startsWith('usd')) {
    const mul = /billion/.test(u) ? 1e9 : /million/.test(u) ? 1e6 : /thousand/.test(u) ? 1e3 : 1;
    return { big: (change ? (sign < 0 ? '−' : '+') : '') + short(Math.abs(v * mul)), dir: change ? sign : 0 };
  }
  if (u === 'x') return { big: `${v}×`, dir: 0 };
  if (/index/.test(u)) return { big: `${v} pts`, dir: 0 };
  if (u === 'count') return { big: Number(v).toLocaleString('en-US'), dir: 0 };
  return fromText(f.statement || '');
};

/** [start, end] years a text is about: a period, else the latest year it names, else the fallback. */
const yearsOf = (t: unknown, fallback?: number): [number, number] | null => {
  const now = new Date().getFullYear();
  const s = String(t || '');
  const r = s.match(/\b((?:19|20)\d\d)\s*(?:–|—|-|to)\s*((?:19|20)\d\d)\b/) || s.match(/\b((?:19|20)\d\d)\/(\d\d)\b/);
  if (r) {
    const a = Number(r[1]);
    const b = r[2].length === 2 ? Math.floor(a / 100) * 100 + Number(r[2]) : Number(r[2]);
    return [a, b];
  }
  const ys = (s.replace(/\([^)]*\)/g, ' ').match(/\b(?:19|20)\d\d\b/g) || []).map(Number).filter((y) => y <= now + 1);
  if (ys.length) return [Math.max(...ys), Math.max(...ys)];
  return fallback ? [fallback, fallback] : null;
};

const LANE: Record<string, number> = { country: 2, segment: 1, region: 2, direct: 0 };
export const LANE_TITLES = ['The artist', 'Their auction segment', 'Home and regional market'];

export const researchFindings = (ir: any): Finding[] => {
  const out: Finding[] = [];
  if ((ir?.findings || []).length) {
    ir.findings.forEach((f: any) => {
      const yr = f.data_year ? ([f.data_year, f.data_year] as [number, number]) : yearsOf(f.statement, f.report_year);
      if (!yr) return;
      const fig = figureOf(f);
      out.push({ li: LANE[f.scope] ?? 2, text: f.statement, report: f.report, cited: !!f.cited, id: f.fact_id, page: f.page, url: f.url, a: yr[0], b: yr[1], ...fig });
    });
    return out;
  }
  (ir?.sections || []).forEach((s: any, si: number) =>
    (s.sentences || []).forEach((x: any, i: number) => {
      if (!(x.facts || []).length) return;
      const src = (ir.sources || []).find((z: any) => z.n === (x.sources || [])[0]) || {};
      const yr = yearsOf(x.text, src.year);
      if (!yr) return;
      out.push({
        li: s.key === 'artist' ? 0 : s.key === 'segment' ? 1 : 2,
        page: (src.pages || [])[0],
        report: src.title,
        id: `${si}-${i}`,
        text: x.text,
        url: src.url,
        cited: true,
        a: yr[0],
        b: yr[1],
        ...fromText(x.text),
      });
    }),
  );
  return out;
};
