import { useState, useRef } from 'react';

import { fmtDate, fmtN, useM, C } from './util';
import { ImgTag } from './ArtworkCard';
import { imageOf } from '../adapters';
/**
 * Price against the year each work was made: axes fitted to the works, each work drawn as its image
 * in a ring coloured by source (works at the same spot nudged sideways); hovering one opens its card.
 */
import { CropImg } from './CropImg';
import { SvgThumb } from './shared';

type Point = { x: number; y: number; a: any };

const span = (lo0: number, hi0: number, n: number) => {
  let lo = lo0;
  let hi = hi0;
  if (hi === lo) {
    lo -= 1;
    hi += 1;
  }
  const raw = (hi - lo) / n;
  const p = Math.pow(10, Math.floor(Math.log10(raw)));
  const st = [1, 2, 2.5, 5, 10].map((m) => m * p).find((s) => s >= raw) || raw;
  const t: number[] = [];
  for (let v = Math.floor(lo / st) * st; v <= Math.ceil(hi / st) * st + 1e-9; v += st) t.push(Number(v.toFixed(6)));
  return t;
};
const money = (v: number) => (v >= 1e6 ? `$${(v / 1e6).toFixed(v % 1e6 ? 1 : 0)}M` : v >= 1e3 ? `$${(v / 1e3).toFixed(v % 1e3 ? 1 : 0)}K` : `$${v}`);

export const PriceScatter = ({ points, color, sold }: { color: (a: any) => string; sold: (a: any) => boolean; points: Point[] }) => {
  const M = useM();
  const wrap = useRef<HTMLDivElement>(null);
  const [tip, setTip] = useState<{ left: number; top: number; a: any } | null>(null);
  const ok = points.filter((p) => !Number.isNaN(p.x) && !Number.isNaN(p.y));
  if (!ok.length) return <p style={{ padding: '24px 16px', fontSize: 13, color: C.ts, margin: 0 }}>No works with a known year to plot.</p>;
  const r = M ? 11 : 18;
  const W = M ? 420 : 980;
  const H = M ? 340 : 440;
  const L = M ? 48 : 64;
  const R = r + 8;
  const Tp = r + 8;
  const B = 40 + r;
  const xs = ok.map((p) => p.x);
  const ys = ok.map((p) => p.y);
  const xpad = Math.max(2, (Math.max(...xs) - Math.min(...xs)) * 0.03);
  const x0 = Math.min(...xs) - xpad;
  const x1 = Math.max(...xs) + xpad;
  const tx = span(Math.min(...xs), Math.max(...xs), M ? 3 : 6).filter((v) => v >= x0 && v <= x1);
  const ty = span(Math.min(...ys), Math.max(...ys), 4);
  const y0 = ty[0];
  const y1 = ty[ty.length - 1];
  const x = (v: number) => L + ((v - x0) * (W - L - R)) / (x1 - x0);
  const y = (v: number) => Tp + ((y1 - v) * (H - Tp - B)) / (y1 - y0 || 1);
  const fs = M ? 11 : 12;
  const gl = H - B + r;
  const placed: { cx: number; cy: number }[] = [];
  const marks = [...ok]
    .sort((a, b) => a.x - b.x || a.y - b.y)
    .map((p) => {
      let cx = x(p.x);
      const cy = y(p.y);
      let k = 0;
      while (placed.some((q) => Math.hypot(q.cx - cx, q.cy - cy) < r * 1.9) && k < 8) {
        k++;
        cx = x(p.x) + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * r * 1.2;
      }
      cx = Math.max(L + r, Math.min(W - R, cx));
      placed.push({ cx, cy });
      return { cx, cy, p };
    });

  const show = (e: React.MouseEvent, a: any) => {
    const box = wrap.current?.getBoundingClientRect();
    const t = (e.currentTarget as Element).getBoundingClientRect();
    if (!box) return;
    let left = t.right - box.left + 10;
    if (left + 260 > box.width) left = t.left - box.left - 270;
    setTip({ top: Math.max(0, t.top - box.top - 120), left: Math.max(0, left), a });
  };

  const tipCard = tip
    ? (() => {
        const a = tip.a;
        const isSold = sold(a);
        const kv = (l: string, v: string) => (
          <div style={{ justifyContent: 'space-between', display: 'flex', fontSize: 12, gap: 12 }}>
            <span style={{ color: C.ts }}>{l}</span>
            <span style={{ textAlign: 'right', fontWeight: 600 }}>{v}</span>
          </div>
        );
        return (
          <div style={{ left: tip.left, top: tip.top }} className="tip">
            <div style={{ boxShadow: '0 8px 24px rgba(0,0,0,.25)', border: `1px solid ${C.border}`, flexDirection: 'column', background: C.card, overflow: 'hidden', borderRadius: 4, display: 'flex', width: 260 }}>
              <div style={{ position: 'relative', background: C.block, height: 170 }}>
                {imageOf(a) && <CropImg crop={a.image_crop} src={imageOf(a)} fit="contain" />}
                <ImgTag pos={{ left: 8, top: 8 }} dot={color(a)}>
                  {isSold ? 'Sold at auction' : 'For sale'}
                </ImgTag>
                {!!a.match_percentage && <ImgTag pos={{ right: 8, top: 8 }}>Match {a.match_percentage}%</ImgTag>}
              </div>
              <div style={{ padding: '10px 12px 12px', flexDirection: 'column', display: 'flex', gap: 4 }}>
                <p style={{ lineHeight: 1.3, fontWeight: 700, fontSize: 13, margin: 0 }}>{a.title}</p>
                <p style={{ fontWeight: 500, fontSize: 12, color: C.ts, margin: 0 }}>
                  by {a.artist_name}
                  {a.year ? ` · ${a.year}` : ''}
                </p>
                <div style={{ borderTop: `1px solid ${C.border}`, margin: '4px 0 2px' }} />
                {kv('Size', a.size || '-')}
                {kv(isSold ? 'Sale price' : 'Asking price', `$${fmtN(a.price)}`)}
                <p style={{ marginBottom: 0, fontSize: 11, marginTop: 4, color: C.ts }}>
                  {isSold ? `Sold ${fmtDate(a.sale_date)} · ${a.source_name || ''}` : `Listed · ${a.source_name || ''}`}
                </p>
              </div>
            </div>
          </div>
        );
      })()
    : null;

  return (
    <div onMouseLeave={() => setTip(null)} style={{ position: 'relative' }} className="chart" ref={wrap}>
      <svg aria-label="Price by year created of similar artists' works" viewBox={`0 0 ${W} ${H}`} role="img">
        {ty.map((v) => (
          <g key={v}>
            <line stroke="var(--border)" strokeOpacity={0.6} x2={W - R} y1={y(v)} y2={y(v)} x1={L} />
            <text textAnchor="end" fill="var(--ts)" fontSize={fs} y={y(v) + 4} x={L - 10}>
              {money(v)}
            </text>
          </g>
        ))}
        <line stroke="var(--border)" x2={W - R} y1={gl} y2={gl} x1={L} />
        {tx.map((v) => (
          <g key={`x${v}`}>
            <line stroke="var(--border)" y2={gl + 5} x1={x(v)} x2={x(v)} y1={gl} />
            <text textAnchor="middle" fill="var(--ts)" fontSize={fs} y={gl + 18} x={x(v)}>
              {v}
            </text>
          </g>
        ))}
        {marks.map((m, i) => {
          const c = color(m.p.a);
          const img = imageOf(m.p.a);
          return (
            <g onMouseEnter={(e) => show(e, m.p.a)} style={{ cursor: 'pointer' }} key={`p${i}`}>
              <circle fill="var(--card)" strokeWidth="2.5" stroke={c} cx={m.cx} cy={m.cy} r={r} />
              {img ? (
                <SvgThumb crop={m.p.a.image_crop} x={m.cx - r + 2} y={m.cy - r + 2} w={(r - 2) * 2} h={(r - 2) * 2} src={img} />
              ) : (
                <circle r={r - 4} cx={m.cx} cy={m.cy} fill={c} />
              )}
            </g>
          );
        })}
      </svg>
      {tipCard}
    </div>
  );
};
