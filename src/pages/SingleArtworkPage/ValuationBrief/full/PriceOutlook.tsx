/**
 * 10. Price Prediction: today and in 2, 5 and 10 years, then the chart: the likely range as a band, the
 * expected line (the art market's typical yearly change) and today's valuation as a dashed line.
 */
import { CSSProperties } from 'react';

import { SectionHeader, SectionBox } from './shared';
import { smoothBand, smoothLine } from '../format';
import { fmtN, useM, A, C } from './util';

const kUsd = (v: number) => (v >= 1e6 ? `$${(v / 1e6).toFixed(2)}M` : v >= 1e3 ? `$${(v / 1e3).toFixed(1).replace('.0', '')}K` : `$${Math.round(v)}`);

export const PriceOutlook = ({ take, d }: { take?: string; d: any }) => {
  const M = useM();
  const pp = d.pricePrediction;
  const cd: any[] = pp?.chartData || [];
  if (cd.length < 2) return null;
  const now = cd[0].optimal;
  const at = (n: number) => cd[Math.min(n, cd.length - 1)];
  const pct = (v: number) => {
    const c = ((v - now) / (now || 1)) * 100;
    return `${c > 0 ? '+' : c < 0 ? '−' : ''}${Math.abs(c).toFixed(1)}%`;
  };
  const big: CSSProperties = { fontVariantNumeric: 'tabular-nums', fontFamily: 'var(--display)', fontSize: M ? 22 : 30, color: 'var(--price)', fontWeight: 700, lineHeight: 1.1, margin: 0 };
  const cells = [
    { label: 'Today', first: true, r: at(0) },
    { label: `In 2 years · ${at(2).label}`, r: at(2) },
    { label: `In 5 years · ${at(5).label}`, r: at(5) },
    { label: `In 10 years · ${at(10).label}`, r: at(10) },
  ];

  // chart
  const W = 980;
  const H = 320;
  const L = 64;
  const R = 24;
  const Tp = 16;
  const B = 34;
  const lo0 = Math.min(...cd.map((r) => r.conservative));
  const hi0 = Math.max(...cd.map((r) => r.optimistic));
  const span = hi0 - lo0 || Math.abs(hi0) || 1;
  const raw = span / 4;
  const e = 10 ** Math.floor(Math.log10(raw));
  const st = [1, 2, 2.5, 5, 10].map((m) => m * e).find((v) => v >= raw) || raw;
  const lo = Math.floor((lo0 - span * 0.08) / st) * st;
  const hi = Math.ceil((hi0 + span * 0.08) / st) * st;
  const x = (i: number) => L + (i * (W - L - R)) / (cd.length - 1);
  const y = (v: number) => Tp + ((hi - v) * (H - Tp - B)) / (hi - lo || 1);
  const ticks: number[] = [];
  for (let v = lo; v <= hi + 1e-6; v += st) ticks.push(v);
  const UP = cd.map((r, i) => [x(i), y(r.optimistic)] as [number, number]);
  const DN = cd.map((r, i) => [x(i), y(r.conservative)] as [number, number]);
  const MIDL = cd.map((r, i) => [x(i), y(r.optimal)] as [number, number]);
  const sw = (s: CSSProperties) => <span style={{ borderRadius: 2, width: 18, ...s }} />;

  return (
    <SectionBox>
      <SectionHeader
        desc={`Where works like this typically drift over 10 years; the expected line follows the art market (+${pp.growthRatePercent ?? 0.5}% a year)`}
        title="Price Prediction"
        take={take}
      />
      <div style={{ padding: M ? '0 12px 12px' : '0 24px 24px', flexDirection: 'column', display: 'flex', gap: 16 }}>
        <div style={{ gridTemplateColumns: M ? '1fr 1fr' : 'repeat(4,minmax(0,1fr))', padding: M ? 12 : '18px 24px', backgroundColor: C.card, rowGap: M ? 14 : 0, display: 'grid' }} className="bs">
          {cells.map((c, i) => (
            <div
              style={
                M
                  ? { borderLeft: i % 2 ? `1px solid ${C.border}` : 'none', paddingLeft: i % 2 ? 14 : 0, minWidth: 0 }
                  : { borderLeft: i ? `1px solid ${C.border}` : 'none', paddingLeft: i ? 28 : 0, paddingRight: 24, minWidth: 0 }
              }
              key={c.label}
            >
              <div style={{ flexDirection: 'column', display: 'flex', gap: 3 }}>
                <p style={{ fontWeight: 600, fontSize: 12, color: C.ts, margin: 0 }}>{c.label}</p>
                <p style={big}>${fmtN(c.r.optimal)}</p>
                <p style={{ fontSize: 12, color: C.ts, margin: 0 }}>{c.first ? "today's valuation" : `${pct(c.r.optimal)} · range ${kUsd(c.r.conservative)} – ${kUsd(c.r.optimistic)}`}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={{ padding: M ? 10 : '16px 20px', backgroundColor: C.card, flexDirection: 'column', display: 'flex', gap: 10 }} className="bs">
          <div style={{ alignItems: 'center', flexWrap: 'wrap', gap: '8px 18px', display: 'flex', fontSize: 12, color: C.ts }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              {sw({ background: 'var(--price)', height: 3 })}
              Expected
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              {sw({ background: A('var(--price)', '30'), height: 10 })}
              Likely range
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              {sw({ borderTop: '1.5px dashed var(--ts)', height: 0 })}
              Today&apos;s valuation
            </span>
          </div>
          <div className="chart">
            <svg aria-label={`Price Prediction to ${cd[cd.length - 1].label}: expected line and likely range`} viewBox={`0 0 ${W} ${H}`} role="img">
              {ticks.map((v) => (
                <g key={v}>
                  <line stroke="var(--border)" strokeOpacity={0.6} x2={W - R} y1={y(v)} y2={y(v)} x1={L} />
                  <text textAnchor="end" fill="var(--ts)" fontSize={12} y={y(v) + 4} x={L - 10}>
                    {kUsd(v)}
                  </text>
                </g>
              ))}
              {cd.map((r, i) => (
                <text textAnchor="middle" fill="var(--ts)" key={r.label} fontSize={12} y={H - 10} x={x(i)}>
                  {r.label}
                </text>
              ))}
              <path fill={A('var(--price)', '24')} d={smoothBand(UP, DN)} />
              <path stroke={A('var(--price)', '70')} d={smoothLine(UP)} strokeWidth={1} fill="none" />
              <path stroke={A('var(--price)', '70')} d={smoothLine(DN)} strokeWidth={1} fill="none" />
              <line strokeDasharray="5 5" stroke="var(--ts)" strokeWidth={1.2} y1={y(now)} y2={y(now)} x2={W - R} x1={L} />
              <text textAnchor="end" fill="var(--ts)" y={y(now) - 8} fontSize={12} x={W - R}>
                today {kUsd(now)}
              </text>
              <path stroke="var(--price)" strokeLinecap="round" d={smoothLine(MIDL)} strokeWidth={3} fill="none" />
              <circle stroke="var(--card)" fill="var(--price)" strokeWidth={2} cy={y(now)} cx={x(0)} r={6} />
              {[2, 5, 10]
                .filter((n) => cd[n])
                .map((n) => (
                  <circle cy={y(cd[n].optimal)} stroke="var(--price)" fill="var(--card)" strokeWidth={2.5} cx={x(n)} key={n} r={4.5}>
                    <title>{`${cd[n].label}: $${fmtN(cd[n].optimal)} (range $${fmtN(cd[n].conservative)} – $${fmtN(cd[n].optimistic)})`}</title>
                  </circle>
                ))}
            </svg>
          </div>
        </div>
      </div>
    </SectionBox>
  );
};
