/**
 * A breakdown bar with its dot legend; every segment and legend item filters a list. With filters
 * set in other parts (`cross`), each segment shows how many of its items match them (solid) inside
 * its total (pale), and the legend reads "matching / total".
 */
import { CSSProperties } from 'react';

import { A, C } from './util';

export type BarPart = { v: number | string; l: string; n: number; m: number; c: string };

type Props = {
  fx: (v: number | string, style?: CSSProperties) => Record<string, any>;
  isOn: (v: number | string) => boolean;
  parts: BarPart[];
  onTint?: string;
  cross: boolean;
};

export const BreakdownBar = ({ onTint = C.secondary, parts, cross, isOn, fx }: Props) => {
  const shown = parts.filter((p) => p.n);
  const tot = parts.reduce((a, p) => a + p.n, 0) || 1;
  return (
    <>
      <div style={{ backgroundColor: C.border, overflow: 'hidden', borderRadius: 5, display: 'flex', height: 10, gap: 2 }}>
        {shown.map((p) => (
          <div title={`${p.l}: ${cross ? `${p.m} of ` : ''}${p.n} · click to filter`} key={String(p.v)} {...fx(p.v, { background: cross ? A(p.c, '40') : p.c, width: `${(p.n / tot) * 100}%`, position: 'relative', minWidth: 4 })}>
            {cross && p.m > 0 && <div style={{ width: `${(p.m / p.n) * 100}%`, position: 'absolute', background: p.c, bottom: 0, left: 0, top: 0 }} />}
          </div>
        ))}
      </div>
      <div style={{ flexWrap: 'wrap', display: 'flex', gap: '4px 6px', marginTop: 10 }}>
        {shown.map((p) => (
          <div
            key={`l${String(p.v)}`}
            {...fx(p.v, {
              backgroundColor: isOn(p.v) ? A(onTint === C.secondary ? C.secondary : p.c, '20') : 'transparent',
              opacity: cross && !p.m ? 0.4 : undefined,
              display: 'inline-flex',
              alignItems: 'center',
              padding: '3px 8px',
              borderRadius: 6,
              fontSize: 12,
              gap: 6,
            })}
          >
            <span style={{ borderRadius: '50%', background: p.c, flex: 'none', height: 8, width: 8 }} />
            <span style={{ fontWeight: isOn(p.v) ? 600 : 400, color: isOn(p.v) ? C.tp : C.ts }}>{p.l}</span>
            {cross ? (
              <span style={{ fontVariantNumeric: 'tabular-nums' }}>
                <b>{p.m}</b>
                <span style={{ color: C.ts }}> / {p.n}</span>
              </span>
            ) : (
              <b style={{ fontVariantNumeric: 'tabular-nums' }}>{p.n}</b>
            )}
          </div>
        ))}
      </div>
    </>
  );
};
