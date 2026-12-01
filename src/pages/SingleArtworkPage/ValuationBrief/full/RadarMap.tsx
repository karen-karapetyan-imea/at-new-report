/**
 * Artist comparable radar map: the artist's 12 closest works placed by sales channel (sector) and
 * match score (distance from the centre), the work itself in the middle; hovering a work shows its card.
 */
import { useState } from 'react';

import { rkA, rkB, rkC, rkN } from '../ramp';
import { type CropBox } from './CropImg';
import { imageOf } from '../adapters';
import { SvgThumb } from './shared';
import { useM, A } from './util';

const SECTORS = ['Auction Houses', 'Verified Sources', 'Online Markets', 'Gallery Network', 'Private Sales'];
const SECTOR_OF: Record<string, string> = { marketplace: 'Online Markets', verified: 'Verified Sources', gallery: 'Gallery Network', auction: 'Auction Houses', private: 'Private Sales' };
const ringColor = (s: number) => (s >= 85 ? 'var(--r1)' : s >= 70 ? 'var(--r2)' : 'var(--ts)');
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

export const RadarMap = ({ centerCrop, center, works }: { centerCrop?: CropBox | null; center: string; works: any[] }) => {
  const M = useM();
  const [hover, setHover] = useState<null | number>(null);
  const width = M ? 300 : 760;
  const height = M ? 260 : 560;
  const size = Math.min(width, height);
  const cx = width / 2;
  const cy = height / 2;
  const R = size / 2 - 32;
  const rMin = R * 0.18;
  const rMax = R * 0.92;
  const cols = [rkN(0, 3), rkB(0, 3), rkA(0, 3), rkC(0, 3), rkB(1, 3)];
  const pol = (r: number, a: number) => ({ x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) });
  const step = (2 * Math.PI) / 5;
  const sec = SECTORS.map((n, i) => {
    const s = -Math.PI / 2 + i * step;
    return { m: s + step / 2, e: s + step, i, n, s };
  });
  const groups: Record<string, any[]> = {};
  works.forEach((it) => {
    const n = SECTOR_OF[String(it.source || '').trim().toLowerCase()] || 'Verified Sources';
    (groups[n] = groups[n] || []).push(it);
  });
  const pts: { sector: string; sim: number; img: string; id: string; x: number; y: number; it: any; }[] = [];
  sec.forEach((s) =>
    (groups[s.n] || []).forEach((it, idx) => {
      const sim = Number(it.similarity_score || 0);
      const t = (clamp(sim, 60, 100) - 60) / 40;
      const r = clamp(rMax - t * (rMax - rMin) + (Math.floor(idx / 7) % 4) * 10, rMin, rMax);
      const a = clamp(s.m + ((idx % 7) - 3) * 0.035, s.s + 0.1, s.e - 0.1);
      pts.push({ ...pol(r, a), id: `pt-${s.i}-${idx}`, img: imageOf(it), sector: s.n, sim, it });
    }),
  );
  const sectorPath = (s: (typeof sec)[number]) => {
    const a = pol(R, s.s);
    const b = pol(R, s.e);
    return `M ${cx} ${cy} L ${a.x} ${a.y} A ${R} ${R} 0 0 1 ${b.x} ${b.y} Z`;
  };

  const tip = (() => {
    if (hover == null || !pts[hover]) return null;
    const p = pts[hover];
    const TW = 240;
    const IH = 120;
    const IP = 8;
    const TT = IH + IP + 16;
    const TH = TT + 100;
    let tx = p.x + 30;
    let ty = p.y - TH / 2;
    if (tx + TW > width - 8) tx = p.x - TW - 30;
    if (ty < 8) ty = 8;
    if (ty + TH > height - 8) ty = height - TH - 8;
    if (M) {
      tx = 50;
      ty = 0;
    }
    const title = String(p.it.title || '');
    return (
      <g transform={`translate(${tx},${ty})`} style={{ pointerEvents: 'none' }}>
        <rect fill="rgba(0,0,0,0.10)" height={TH + 2} width={TW} rx="4" x="2" y="2" />
        <rect stroke="var(--border)" fill="var(--card)" height={TH} width={TW} rx="4" />
        <rect width={TW - IP * 2} fill="var(--block)" height={IH} x={IP} y={IP} rx="8" />
        {p.img && (
          <SvgThumb crop={p.it.image_crop} w={TW - IP * 2} round={false} src={p.img} radius={8} x={IP} y={IP} h={IH} />
        )}
        <text fontWeight="600" fill="var(--tp)" fontSize="14" y={TT + 4} x="12">
          {title.length > 24 ? `${title.slice(0, 24)}…` : title}
        </text>
        <text fill="var(--ts)" fontSize="12" y={TT + 28} x="12">
          {p.it.source_name ? `${p.it.source_name} · ` : ''}
          {p.sector}
        </text>
        {p.it.size && (
          <text fill="var(--ts)" fontSize="10" y={TT + 44} x="12">
            Size: {p.it.size}
          </text>
        )}
        <text fill={ringColor(p.sim)} fontWeight="500" fontSize="12" y={TT + 66} x="12">
          Match: {p.sim}%
        </text>
        <text fontWeight="500" fill="var(--ts)" fontSize="12" y={TT + 88} x="12">
          Price: {p.it.price || '—'}
        </text>
      </g>
    );
  })();

  return (
    <div style={{ overflow: 'hidden', maxWidth: '100%', borderRadius: 3, width }}>
      <svg style={{ fontFamily: 'var(--font)', display: 'block', height: 'auto', width: '100%' }} onMouseLeave={() => setHover(null)} viewBox={`0 0 ${width} ${height}`}>
        <rect fill="var(--mine)" height={height} width={width} />
        {sec.map((s, i) => (
          <path fill={A(cols[i], '36')} strokeDasharray="6 4" strokeOpacity={0.19} stroke="var(--tp)" d={sectorPath(s)} key={s.n} />
        ))}
        <circle strokeDasharray="6 6" strokeOpacity={0.19} stroke="var(--tp)" r={R * 0.72} fill="none" cx={cx} cy={cy} />
        <circle strokeDasharray="6 6" strokeOpacity={0.19} stroke="var(--tp)" r={R * 0.48} fill="none" cx={cx} cy={cy} />
        <circle strokeOpacity={0.31} stroke="var(--tp)" strokeWidth="2" fill="none" cx={cx} cy={cy} r={R} />
        <text y={cy - R * 0.72 - 10} textAnchor="middle" fill="var(--ts)" fontSize="12" x={cx}>
          Context Reference (&lt;70%)
        </text>
        <text y={cy - R * 0.48 - 10} textAnchor="middle" fill="var(--r2)" fontSize="12" x={cx}>
          Moderate Match (70–85%)
        </text>
        <text y={cy - R * 0.3 - 10} textAnchor="middle" fill="var(--r1)" fontSize="12" x={cx}>
          High Similarity (&gt;85%)
        </text>
        {sec.map((s, i) => {
          const l = pol(R + 22, s.m);
          return (
            <g key={`l${s.n}`}>
              <rect fill="var(--card)" stroke={cols[i]} x={l.x - 48} y={l.y - 21} height="23" width="94" rx="4" />
              <text textAnchor="middle" fill="var(--tp)" fontWeight="500" fontSize="10" x={l.x - 1} y={l.y - 6}>
                {s.n}
              </text>
            </g>
          );
        })}
        {center && (
          <SvgThumb crop={centerCrop} src={center} x={cx - 18} y={cy - 18} w={36} h={36} />
        )}
        <text textAnchor="middle" fill="var(--tp)" fontSize="10" y={cy + 28} x={cx}>
          Your Artwork
        </text>
        {pts.map((p, k) => (
          <g onMouseEnter={() => setHover(k)} style={{ cursor: 'pointer' }} key={p.id}>
            <circle stroke={ringColor(p.sim)} strokeWidth="2" fill="white" cx={p.x} cy={p.y} r="24" />
            {p.img ? (
              <SvgThumb crop={p.it.image_crop} x={p.x - 22} y={p.y - 22} src={p.img} w={44} h={44} />
            ) : (
              <circle fill="rgba(148,163,184,0.25)" cx={p.x} cy={p.y} r="22" />
            )}
            {p.sim >= 70 && (
              <>
                <circle stroke={ringColor(p.sim)} cx={p.x + 16} cy={p.y - 16} fill="white" r="7" />
                <path d={`M ${p.x + 12} ${p.y - 16} L ${p.x + 15} ${p.y - 13} L ${p.x + 20} ${p.y - 19}`} stroke={ringColor(p.sim)} strokeLinejoin="round" strokeLinecap="round" fill="none" />
              </>
            )}
          </g>
        ))}
        {tip}
      </svg>
    </div>
  );
};
