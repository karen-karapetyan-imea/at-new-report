/**
 * Institutional research: the takeaway, a timeline of every finding by year (one card per year;
 * selecting it opens all its statements with page links), the brief's cited sections, every finding
 * grouped by report, and the numbered sources. Citation markers open the source card.
 */
import { ReactNode, Fragment, useState } from 'react';

import { researchFindings, type Finding, LANE_TITLES } from './researchFindings';
import { useSourcePop } from './sourcePopContext';
import { rkA, rkB, rkC } from '../ramp';
import { useM, A, C } from './util';
import { Icon } from './shared';

const COLS = [rkA(0, 2), rkB(0, 2), rkC(0, 2)];
const pagesOf = (p: unknown) => {
  const a = Array.isArray(p) ? p : p ? [p] : [];
  return !a.length ? '' : a.length === 1 ? `p. ${a[0]}` : `pp. ${a[0]}–${a[a.length - 1]}`;
};
const cut = (t: string, n: number) => {
  const s = String(t).replace(/\s+/g, ' ').trim();
  return s.length > n ? `${s.slice(0, s.lastIndexOf(' ', n - 1))}…` : s;
};
const reportShort = (r?: string) => cut(String(r || ''), 44);

export const InstitutionalResearch = ({ ir }: { ir: any }) => {
  const M = useM();
  const pop = useSourcePop();
  const [openYear, setOpenYear] = useState<null | number>(null);
  const [allOpen, setAllOpen] = useState(true);
  const [srcOpen, setSrcOpen] = useState(false);
  const [full, setFull] = useState(false);
  if (!ir || ir.coverage === 'none') return null;
  const sources: any[] = ir.sources || [];

  const cite = (ns?: number[]) =>
    ns?.length ? (
      <sup className="ir-cite">
        [
        {ns.map((n, i) => (
          <Fragment key={n}>
            {i > 0 && ', '}
            <a
              onClick={(e) => {
                e.preventDefault();
                const s = sources.find((x) => x.n === Number(n));
                if (s) pop(e.currentTarget, { meta: [s.year, pagesOf(s.pages)].filter(Boolean).join(' · '), title: s.title, link: s.url, n: s.n });
              }}
              href={`#ir-src-${n}`}
            >
              {n}
            </a>
          </Fragment>
        ))}
        ]
      </sup>
    ) : null;
  // text with *italics* and [n] markers
  const rich = (t: string) => {
    const parts: ReactNode[] = [];
    const re = /\*([^*]+)\*|\s*\[(\d+(?:\s*,\s*\d+)*)\]/g;
    let last = 0;
    let m: null | RegExpExecArray;
    while ((m = re.exec(t))) {
      if (m.index > last) parts.push(t.slice(last, m.index));
      parts.push(m[1] ? <em key={m.index}>{m[1]}</em> : <Fragment key={m.index}>{cite(m[2].split(/\s*,\s*/).map(Number))}</Fragment>);
      last = re.lastIndex;
    }
    parts.push(t.slice(last));
    return parts;
  };
  const sum = ir.summary || ir.headline;
  const items = researchFindings(ir);

  // ---- timeline: one node per year (a period goes to its last year)
  const byYear = new Map<number, Finding[]>();
  items.forEach((e) => byYear.set(e.b, [...(byYear.get(e.b) || []), e]));
  const years = [...byYear.keys()].sort((a, b) => a - b);
  const lanesUsed = [...new Set(items.map((e) => e.li))].sort();
  const row = (e: Finding, open: boolean) => (
    <div style={{ gridTemplateColumns: '10px minmax(0,1fr)', alignItems: 'start', display: 'grid', gap: 8 }} key={e.id}>
      <i style={{ background: COLS[e.li % 3], borderRadius: '50%', marginTop: 6, height: 8, width: 8 }} />
      <div style={{ minWidth: 0 }}>
        {e.big && <span style={{ color: e.dir < 0 ? 'var(--against)' : e.dir > 0 ? 'var(--for)' : C.tp, fontFamily: 'var(--display)', lineHeight: 1.15, marginRight: 6, fontSize: 18 }}>{e.big}</span>}
        {e.a !== e.b && <span style={{ color: COLS[e.li % 3], fontWeight: 600, fontSize: 11 }}>{`${e.a}–${String(e.b).slice(2)} `}</span>}
        <span style={{ color: open ? C.tp : C.ts, lineHeight: 1.45, fontSize: 12 }}>{open ? e.text : cut(e.text, 74)}</span>
        <span style={{ fontStyle: 'italic', display: 'block', fontSize: 11, marginTop: 1, color: C.ts }}>
          {open && e.url ? (
            <a rel="noopener noreferrer" target="_blank" className="u" href={e.url}>
              {e.report}
              {e.page ? `, p. ${e.page}` : ''}
            </a>
          ) : open ? (
            `${e.report || ''}${e.page ? `, p. ${e.page}` : ''}`
          ) : (
            reportShort(e.report)
          )}
        </span>
      </div>
    </div>
  );
  const card = (y: number, pos: 'bottom' | 'top') => {
    const list = [...(byYear.get(y) || [])].sort((p, q) => p.li - q.li || Number(q.cited) - Number(p.cited));
    const on = openYear === y;
    const shown = on ? list : list.slice(0, 3);
    const toggle = () => setOpenYear(on ? null : y);
    return (
      <div
        style={{
          padding: pos === 'top' ? '4px 8px 10px 10px' : '10px 8px 4px 10px',
          background: on ? A(C.secondary, '10') : 'transparent',
          borderLeft: `2px solid ${C.tp}`,
          flexDirection: 'column',
          cursor: 'pointer',
          display: 'flex',
          width: '100%',
          minWidth: 0,
          gap: 8,
        }}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && !(e.target as HTMLElement).closest('a[href]') && (e.preventDefault(), toggle())}
        onClick={(e) => !(e.target as HTMLElement).closest('a[href]') && toggle()}
        aria-expanded={on}
        role="button"
        tabIndex={0}
      >
        <span style={{ alignItems: 'baseline', display: 'flex', gap: 8 }}>
          <b style={{ fontVariantNumeric: 'tabular-nums', fontSize: 15, color: C.tp }}>{y}</b>
          <span style={{ fontSize: 11, color: C.ts }}>
            {list.length} finding{list.length === 1 ? '' : 's'}
          </span>
        </span>
        {shown.map((e) => row(e, on))}
        {!on && list.length > 3 && <span style={{ color: 'var(--act)', fontWeight: 600, fontSize: 11 }}>+{list.length - 3} more · open</span>}
      </div>
    );
  };
  const timeline = items.length ? (
    <div style={{ backgroundColor: C.card, flexDirection: 'column', padding: M ? 12 : 16, display: 'flex', gap: 12 }} className="bs">
      <div style={{ justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', display: 'flex', gap: 8 }}>
        <p style={{ textTransform: 'uppercase', letterSpacing: '.06em', fontWeight: 600, fontSize: 12, color: C.ts, margin: 0 }}>Timeline of the findings</p>
        <p style={{ fontSize: 11, color: C.ts, margin: 0 }}>
          {items.length} finding{items.length === 1 ? '' : 's'} from the reports, by year · select a year to read them all
        </p>
      </div>
      <div style={{ flexWrap: 'wrap', display: 'flex', gap: 14 }}>
        {lanesUsed.map((li) => (
          <span style={{ display: 'inline-flex', alignItems: 'center', fontSize: 11, color: C.ts, gap: 6 }} key={li}>
            <i style={{ background: COLS[li % 3], borderRadius: '50%', height: 9, width: 9 }} />
            {LANE_TITLES[li]}
          </span>
        ))}
      </div>
      {M ? (
        <div style={{ flexDirection: 'column', position: 'relative', paddingLeft: 18, display: 'flex', gap: 10 }}>
          <span style={{ position: 'absolute', background: C.border, bottom: 4, width: 2, left: 5, top: 4 }} aria-hidden="true" />
          {years.map((y) => (
            <div style={{ position: 'relative' }} key={y}>
              <span style={{ position: 'absolute', borderRadius: '50%', background: C.tp, height: 10, left: -17, width: 10, top: 13 }} aria-hidden="true" />
              {card(y, 'bottom')}
            </div>
          ))}
        </div>
      ) : (
        <div style={{ overflowX: 'auto', paddingBottom: 4 }}>
          <div style={{ gridTemplateColumns: `repeat(${years.length},minmax(150px,1fr)) minmax(90px,.7fr)`, minWidth: `${years.length * 150 + 98}px`, gridTemplateRows: 'auto 22px auto', display: 'grid', paddingLeft: 6 }}>
            <span style={{ background: C.border, gridColumn: '1 / -1', alignSelf: 'center', gridRow: 2, height: 2 }} aria-hidden="true" />
            {years.map((y, i) => {
              const top = i % 2 === 0;
              return (
                <Fragment key={y}>
                  <div style={{ alignSelf: top ? 'end' : 'start', gridColumn: `${i + 1} / span 2`, gridRow: top ? 1 : 3, paddingRight: 12, display: 'flex' }}>{card(y, top ? 'top' : 'bottom')}</div>
                  <span style={{ position: 'relative', gridColumn: i + 1, gridRow: 2 }} aria-hidden="true">
                    <i style={{ top: top ? 0 : '50%', position: 'absolute', background: C.tp, height: '50%', width: 2, left: 0 }} />
                    <i style={{ position: 'absolute', borderRadius: '50%', background: C.tp, marginTop: -5, height: 10, top: '50%', width: 10, left: -4 }} />
                  </span>
                </Fragment>
              );
            })}
          </div>
        </div>
      )}
    </div>
  ) : null;

  // ---- every finding grouped by report, newest report first
  const allFindings = (() => {
    if (!(ir.findings || []).length || !items.length) return null;
    const groups = new Map<string, Finding[]>();
    items.forEach((e) => groups.set(e.report || '', [...(groups.get(e.report || '') || []), e]));
    const yearOfReport = (r: string) => (ir.findings.find((f: any) => f.report === r) || {}).report_year || 0;
    const reports = [...groups.keys()].sort((a, b) => yearOfReport(b) - yearOfReport(a) || a.localeCompare(b));
    return (
      <div style={{ backgroundColor: C.card, flexDirection: 'column', padding: M ? 12 : 16, display: 'flex', gap: 12 }} className="bs">
        <button
          style={{ textTransform: 'uppercase', background: 'transparent', alignSelf: 'flex-start', letterSpacing: '.06em', alignItems: 'center', cursor: 'pointer', font: 'inherit', display: 'flex', fontWeight: 600, fontSize: 12, color: C.ts, padding: 0, border: 0, gap: 6 }}
          onClick={() => setAllOpen(!allOpen)}
          aria-expanded={allOpen}
          type="button"
        >
          All findings by report · {items.length} from {reports.length} source{reports.length === 1 ? '' : 's'}
          <Icon name={allOpen ? 'caretUp' : 'caretDown'} color={C.ts} size={14} />
        </button>
        {allOpen &&
          reports.map((r) => {
            const list = [...(groups.get(r) || [])].sort((p, q) => q.b - p.b || p.li - q.li);
            const first = ir.findings.find((f: any) => f.report === r) || {};
            const link = first.url ? String(first.url).replace(/#page=\d+$/, '') : '';
            return (
              <div style={{ borderTop: `1px solid ${C.border}`, flexDirection: 'column', display: 'flex', paddingTop: 10, gap: 6 }} key={r}>
                <div style={{ alignItems: 'baseline', flexWrap: 'wrap', display: 'flex', gap: 8 }}>
                  {link ? (
                    <a style={{ fontWeight: 600, color: C.alt, fontSize: 14 }} rel="noopener noreferrer" target="_blank" className="u" href={link}>
                      {r}
                    </a>
                  ) : (
                    <span style={{ fontWeight: 600, fontSize: 14 }}>{r}</span>
                  )}
                  <span style={{ fontSize: 11, color: C.ts }}>
                    {list.length} finding{list.length === 1 ? '' : 's'}
                    {first.kind === 'auction_records' ? ' · Arty Traders data' : ''}
                  </span>
                </div>
                {list.map((e) => (
                  <div style={{ gridTemplateColumns: M ? '10px 64px minmax(0,1fr)' : '10px 88px minmax(0,1fr) 70px', alignItems: 'baseline', display: 'grid', fontSize: 13, gap: 10 }} key={e.id}>
                    <i style={{ background: COLS[e.li % 3], alignSelf: 'center', borderRadius: '50%', height: 8, width: 8 }} />
                    <b style={{ color: e.dir < 0 ? 'var(--against)' : e.dir > 0 ? 'var(--for)' : C.tp, fontVariantNumeric: 'tabular-nums' }}>{e.big || '·'}</b>
                    <span style={{ lineHeight: 1.5, color: C.ts, minWidth: 0 }}>
                      {e.text}
                      {!e.cited && (
                        <span style={{ textTransform: 'uppercase', letterSpacing: '.04em', fontWeight: 600, marginLeft: 6, opacity: 0.8, fontSize: 10, color: C.ts }}>not in the brief</span>
                      )}
                    </span>
                    {!M && (
                      <span style={{ textAlign: 'right', fontSize: 11, color: C.ts }}>
                        {e.url && e.page ? (
                          <a rel="noopener noreferrer" target="_blank" className="u" href={e.url}>
                            p. {e.page}
                          </a>
                        ) : e.page ? (
                          `p. ${e.page}`
                        ) : e.a === e.b ? (
                          e.a
                        ) : (
                          `${e.a}–${e.b}`
                        )}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            );
          })}
      </div>
    );
  })();

  return (
    <div style={{ padding: M ? 12 : 24, width: '100%' }}>
      <div style={{ opacity: ir.coverage === 'context' ? 0.85 : 1, backgroundColor: A(C.secondary, '10'), flexDirection: 'column', padding: M ? 12 : 24, display: 'flex', width: '100%', gap: 16 }}>
        <div style={{ alignItems: 'center', flexWrap: 'wrap', display: 'flex', gap: 8 }}>
          <Icon color={C.primary} name="bookOpen" size={20} />
          <p style={{ fontWeight: 500, fontSize: 14, margin: 0 }}>Institutional Research</p>
        </div>
        {sum?.text && (
          <div style={{ border: `1px solid ${C.border}`, backgroundColor: C.card, padding: M ? 12 : 16, borderRadius: 6, width: '100%' }}>
            <p style={{ fontSize: M ? 13 : 15, fontWeight: 500, lineHeight: 1.6, color: C.tp, margin: 0 }}>
              {rich(sum.text)}
              {cite(sum.sources)}
            </p>
          </div>
        )}
        {timeline}
        <button
          style={{ padding: M ? '12px' : '14px 16px', border: `1px solid ${C.border}`, justifyContent: 'space-between', backgroundColor: C.card, alignItems: 'center', cursor: 'pointer', textAlign: 'left', font: 'inherit', display: 'flex', borderRadius: 6, width: '100%', gap: 12 }}
          onClick={() => setFull(!full)}
          aria-expanded={full}
          type="button"
        >
          <span style={{ flexDirection: 'column', display: 'flex', gap: 2 }}>
            <span style={{ color: 'var(--act)', fontWeight: 600, fontSize: 14 }}>{full ? 'Hide the full research' : 'Read the full research'}</span>
            <span style={{ fontSize: 12, color: C.ts }}>
              {[(ir.sections || []).length && `${(ir.sections || []).length} sections`, items.length && `${items.length} findings`, sources.length && `${sources.length} sources`].filter(Boolean).join(' · ')}
            </span>
          </span>
          <Icon name={full ? 'caretUp' : 'caretDown'} color="var(--act)" size={18} />
        </button>
        {full && (
          <>
        {(ir.sections || []).map((s: any) => (
          <div style={{ backgroundColor: C.card, flexDirection: 'column', padding: M ? 12 : 16, display: 'flex', gap: 8 }} key={s.key || s.title} className="bs">
            <p style={{ textTransform: 'uppercase', letterSpacing: '.06em', fontWeight: 600, fontSize: 12, color: C.ts, margin: 0 }}>{s.title}</p>
            <p style={{ fontSize: M ? 12 : 14, lineHeight: 1.65, color: C.ts, margin: 0 }}>{rich(s.text || '')}</p>
          </div>
        ))}
        {allFindings}
        {sources.length > 0 && (
          <div style={{ borderTop: `1px solid ${C.border}`, flexDirection: 'column', display: 'flex', paddingTop: 12, gap: 8 }}>
            <button
              style={{ textTransform: 'uppercase', background: 'transparent', alignSelf: 'flex-start', letterSpacing: '.06em', alignItems: 'center', cursor: 'pointer', font: 'inherit', display: 'flex', fontWeight: 600, fontSize: 12, color: C.ts, padding: 0, border: 0, gap: 6 }}
              onClick={() => setSrcOpen(!srcOpen)}
              aria-expanded={srcOpen}
              type="button"
            >
              {srcOpen ? 'Hide' : 'Show'} sources · {sources.length}
              <Icon name={srcOpen ? 'caretUp' : 'caretDown'} color={C.ts} size={14} />
            </button>
            {srcOpen &&
              sources.map((s) => (
                <div style={{ gridTemplateColumns: '28px 1fr', borderRadius: 4, display: 'grid', padding: 8, gap: 6 }} id={`ir-src-${s.n}`} className="ir-src" key={s.n}>
                  <p style={{ color: 'var(--act)', fontWeight: 700, paddingTop: 2, fontSize: 12, margin: 0 }}>{s.n}</p>
                  <div style={{ minWidth: 0 }}>
                    {s.url ? (
                      <a style={{ overflowWrap: 'anywhere', fontWeight: 600, color: C.alt, fontSize: 14 }} rel="noopener noreferrer" target="_blank" className="u" href={s.url}>
                        {s.title}
                      </a>
                    ) : (
                      <span style={{ fontWeight: 600, fontSize: 14 }}>{s.title}</span>
                    )}
                    {s.kind === 'auction_records' && (
                      <span style={{ backgroundColor: C.block, display: 'inline-block', verticalAlign: '2px', padding: '2px 10px', fontWeight: 600, borderRadius: 6, marginLeft: 8, fontSize: 10, color: C.ts }}>
                        Arty Traders data · no link
                      </span>
                    )}
                    <p style={{ fontSize: 12, color: C.ts, margin: 0 }}>{[s.year, pagesOf(s.pages)].filter(Boolean).join(' · ')}</p>
                  </div>
                </div>
              ))}
          </div>
        )}
          </>
        )}
      </div>
    </div>
  );
};
