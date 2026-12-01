/**
 * 3. Exhibition history: a summary panel (count, activity by year with the last five years marked,
 * then how much the shows count, their type and the museums) whose every part filters the list below,
 * one filter per part, combined; the list is newest first, with prestige stripes and evidence dots.
 */
import { CSSProperties, ReactNode, useState } from 'react';

import { SectionHeader, ShowMoreBar, YearLabels, SectionBox, NoInfo, Pill } from './shared';
import { byNewest, useM, A, C } from './util';
import { rkA, rkB, rkC } from '../ramp';

type Filter = { v: number | string; k: string };
type Part = { v: number | string; l: string; n: number; c: string };

const TYPE_LABEL: Record<string, string> = { retrospective: 'retrospectives', art_fair: 'art fairs', biennale: 'biennales', other: 'other shows', group: 'group shows', solo: 'solo shows' };
const TYPE_NAME: Record<string, string> = { retrospective: 'Retrospective', art_fair: 'Art fair', biennale: 'Biennale', group: 'Group show', solo: 'Solo show', other: 'Other' };
const TIER: Record<number, string> = { 2: 'Major Institutional Museum', 3: 'Regional & Emerging Museum', 1: 'Global Museum' };
const dimOf = (k: string) => (k === 'recent' ? 'year' : k === 'solomuseum' ? 'tier' : k);
const typeOf = (e: any) => (['art_fair', 'biennale', 'group', 'retrospective', 'solo'].includes(e.type) ? e.type : 'other');
const yearOf = (e: any) => {
  const m = String(e.date || '').match(/\b(19|20)\d{2}\b/);
  return m ? Number(m[0]) : null;
};
const reEsc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** The venue line shows venue and city, so the title drops them ("X at the Venue, City" -> "X"). */
const cleanTitle = (t: string, v?: string) => {
  if (!v) return t;
  const parts = v.split(', ');
  const city = parts.length > 1 ? parts[parts.length - 1] : '';
  const name = parts.length > 1 ? parts.slice(0, -1).join(', ') : v;
  let s = t.replace(new RegExp(`\\s+at\\s+(the\\s+)?${reEsc(v)}$`, 'i'), '');
  if (s !== t) return s.trim() || t;
  if (city && s.endsWith(`, ${city}`)) s = s.slice(0, -(city.length + 2));
  s = s.replace(new RegExp(`\\s+at\\s+(the\\s+)?${reEsc(name)}$`, 'i'), '');
  return s.trim() || t;
};

export const ExhibitionHistory = ({ take, d }: { take?: string; d: any }) => {
  const M = useM();
  const [F, setF] = useState<Record<string, Filter>>({});
  const [more, setMore] = useState(false);
  const it: any[] = d.exhibitions?.items || [];
  if (!it.length)
    return (
      <SectionBox style={{ overflow: 'hidden' }}>
        <SectionHeader title="Exhibition history" take={take} />
        <div style={{ padding: M ? 12 : '0 24px 24px 24px', height: 68 }}>
          <NoInfo />
        </div>
      </SectionBox>
    );

  const nowY = new Date().getFullYear();
  const act = Object.values(F);
  const one = (e: any, x: Filter) => {
    if (x.k === 'year') return yearOf(e) === x.v;
    if (x.k === 'recent') return (yearOf(e) || 0) >= nowY - 5;
    if (x.k === 'prestige') return (e.prestige || 'standard') === x.v;
    if (x.k === 'type') return typeOf(e) === x.v;
    if (x.k === 'tier') return e.venueTier === x.v;
    if (x.k === 'solomuseum') return !!e.venueTier && ['retrospective', 'solo'].includes(e.type);
    return true;
  };
  const list = it.filter((e) => act.every((x) => one(e, x))).sort(byNewest((e: any) => e.date));
  const listFor = (k: string) => it.filter((e) => act.every((x) => dimOf(x.k) === dimOf(k) || one(e, x)));
  const isOn = (k: string, v: number | string) => {
    const x = F[dimOf(k)];
    return !!x && x.k === k && x.v === v;
  };
  const dim = (k: string, v: number | string) => !!F[dimOf(k)] && !isOn(k, v);
  const cross = (k: string) => act.some((x) => dimOf(x.k) !== dimOf(k));
  const toggle = (k: string, v: number | string) =>
    setF((prev) => {
      const next = { ...prev };
      const dk = dimOf(k);
      if (next[dk] && next[dk].k === k && next[dk].v === v) delete next[dk];
      else next[dk] = { k, v };
      return next;
    });
  const fx = (k: string, v: number | string, style: CSSProperties = {}) => ({
    onKeyDown: (e: React.KeyboardEvent) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), toggle(k, v)),
    style: { opacity: dim(k, v) ? 0.4 : 1, transition: 'opacity .2s', cursor: 'pointer', ...style },
    onClick: () => toggle(k, v),
    'aria-pressed': isOn(k, v),
    role: 'button',
    tabIndex: 0,
  });
  const label = (x: Filter) =>
    x.k === 'year'
      ? `${x.v}`
      : x.k === 'recent'
        ? 'last 5 years'
        : x.k === 'prestige'
          ? ({ standard: 'Standard', notable: 'Notable', major: 'Major' } as Record<string, string>)[x.v as string]
          : x.k === 'type'
            ? TYPE_LABEL[x.v as string]
            : x.k === 'tier'
              ? ['', 'Global Museum', 'Major Institutional Museum', 'Regional & Emerging Museum'][x.v as number]
              : 'solo museum shows';
  const PRESTIGE: Record<string, { label: string; bg: string; c: string }> = {
    major: { label: 'Major exhibition', bg: A(rkA(0, 3), '10'), c: rkA(0, 3) },
    standard: { label: 'Standard exhibition', c: rkA(2, 3), bg: '' },
    notable: { label: 'Notable exhibition', c: rkA(1, 3), bg: '' },
  };
  const many = list.length > (M ? 3 : 5);
  const open = act.length ? true : many ? more : true;

  const es = d.exhibitions.summary;
  let summary: ReactNode = null;
  if (es) {
    const yrs: Record<number, number> = {};
    const yrsF: Record<number, number> = {};
    it.forEach((e) => {
      const y = yearOf(e);
      if (y) yrs[y] = (yrs[y] || 0) + 1;
    });
    listFor('year').forEach((e) => {
      const y = yearOf(e);
      if (y) yrsF[y] = (yrsF[y] || 0) + 1;
    });
    const crY = cross('year');
    const maxN = Math.max(1, ...Object.values(yrs));
    const years: number[] = [];
    if (es.firstYear && es.lastYear) for (let y = es.firstYear; y <= es.lastYear; y++) years.push(y);
    const firstRecent = years.findIndex((y) => y >= nowY - 5);
    const timeline = years.length ? (
      <div style={{ gridTemplateColumns: `repeat(${years.length},minmax(0,1fr))`, alignSelf: M ? 'stretch' : undefined, width: M ? '100%' : undefined, display: 'grid', columnGap: 3, minWidth: 0, rowGap: 4, flex: 1 }}>
        {firstRecent >= 0 && (
          <div title="Click to filter" {...fx('recent', 1, { gridColumn: `${firstRecent + 1} / -1`, flexDirection: 'column', alignItems: 'center', display: 'flex', gridRow: 1, gap: 3 })}>
            <span style={{ textDecoration: isOn('recent', 1) ? 'underline' : undefined, whiteSpace: 'nowrap', color: 'var(--r1)', fontWeight: 600, fontSize: 11 }}>
              last 5 years: {crY ? `${listFor('year').filter((e) => (yearOf(e) || 0) >= nowY - 5).length} of ` : ''}
              {es.recentShows}
            </span>
            <span style={{ borderRight: '2px solid var(--r1)', borderLeft: '2px solid var(--r1)', borderTop: '2px solid var(--r1)', borderRadius: '4px 4px 0 0', alignSelf: 'stretch', height: 6 }} />
          </div>
        )}
        {years.map((y, i) => {
          const n = yrs[y] || 0;
          const m = yrsF[y] || 0;
          const solid = y >= nowY - 5 ? 'var(--r1)' : A('var(--r1)', '60');
          const style: CSSProperties = {
            backgroundColor: n ? (crY ? A('var(--r1)', '30') : isOn('year', y) ? 'var(--r1)' : solid) : C.border,
            height: n ? `${Math.max(6, (n / maxN) * 64)}px` : '2px',
            opacity: crY && n && !m ? 0.5 : undefined,
            borderRadius: '3px 3px 0 0',
            position: 'relative',
            overflow: 'hidden',
            gridColumn: i + 1,
            alignSelf: 'end',
            gridRow: 2,
          };
          return n ? (
            <div title={`${y}: ${crY ? `${m} of ` : ''}${n} exhibition${n === 1 ? '' : 's'} · click to filter`} aria-label={`${y}: ${n} exhibitions`} key={y} {...fx('year', y, style)}>
              {crY && m > 0 && <div style={{ background: isOn('year', y) ? 'var(--r1)' : solid, height: `${(m / n) * 100}%`, position: 'absolute', bottom: 0, right: 0, left: 0 }} />}
            </div>
          ) : (
            <div style={style} key={y} />
          );
        })}
        <div style={{ gridColumn: 1, gridRow: 2, height: 64 }} />
        <YearLabels isOn={(y) => isOn('year', y)} labelPx={M ? 20 : 32} size={M ? 8 : 10} years={years} short={M} row={3} />
      </div>
    ) : null;

    const bar = (k: string, raw: Part[]) => {
      const parts = raw.map((p) => ({ ...p, m: listFor(k).filter((e) => (k === 'prestige' ? (e.prestige || 'standard') === p.v : k === 'tier' ? e.venueTier === p.v : typeOf(e) === p.v)).length }));
      const tot = parts.reduce((a, p) => a + p.n, 0) || 1;
      const cr = cross(k);
      return (
        <>
          <div style={{ backgroundColor: C.border, overflow: 'hidden', borderRadius: 5, display: 'flex', height: 10, gap: 2 }}>
            {parts
              .filter((p) => p.n)
              .map((p) => (
                <div title={`${p.l}: ${cr ? `${p.m} of ` : ''}${p.n} · click to filter`} key={String(p.v)} {...fx(k, p.v, { background: cr ? A(p.c, '40') : p.c, width: `${(p.n / tot) * 100}%`, position: 'relative', minWidth: 4 })}>
                  {cr && p.m > 0 && <div style={{ width: `${(p.m / p.n) * 100}%`, position: 'absolute', background: p.c, bottom: 0, left: 0, top: 0 }} />}
                </div>
              ))}
          </div>
          <div style={{ flexWrap: 'wrap', display: 'flex', gap: '4px 6px', marginTop: 10 }}>
            {parts
              .filter((p) => p.n)
              .map((p) => (
                <div
                  key={`l${String(p.v)}`}
                  {...fx(k, p.v, {
                    backgroundColor: isOn(k, p.v) ? A(p.c, '20') : 'transparent',
                    opacity: cr && !p.m ? 0.4 : undefined,
                    display: 'inline-flex',
                    alignItems: 'center',
                    padding: '3px 8px',
                    borderRadius: 6,
                    fontSize: 12,
                    gap: 6,
                  })}
                >
                  <span style={{ borderRadius: '50%', background: p.c, flex: 'none', height: 8, width: 8 }} />
                  <span style={{ fontWeight: isOn(k, p.v) ? 600 : 400, color: isOn(k, p.v) ? C.tp : C.ts }}>{p.l}</span>
                  {cr ? (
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
    const column = (title: string, inner: ReactNode) => (
      <div style={{ minWidth: M ? '100%' : 0, flexDirection: 'column', display: 'flex', flex: 1, gap: 10 }}>
        <p style={{ fontWeight: 600, fontSize: 12, color: C.tp, margin: 0 }}>{title}</p>
        {inner}
      </div>
    );
    const bp = es.byPrestige || {};
    const bt = es.byType || {};
    const tiers = es.institutionShowsByTier || {};
    const solo = es.soloInstitutionShows;
    summary = (
      <>
        <div style={{ padding: M ? '0 12px 12px' : '0 24px 16px' }}>
          <div style={{ padding: M ? 12 : '20px 24px', backgroundColor: C.card, flexDirection: 'column', gap: M ? 16 : 20, display: 'flex' }} className="bs">
            <div style={{ flexDirection: M ? 'column' : 'row', alignItems: 'stretch', gap: M ? 12 : 32, display: 'flex' }}>
              <div style={{ alignSelf: M ? 'flex-start' : 'stretch', justifyContent: 'center', flexDirection: 'column', display: 'flex', gap: M ? 4 : 8, flex: 'none' }}>
                <p style={{ fontWeight: 600, fontSize: 12, color: C.ts, margin: 0 }}>Exhibition summary</p>
                <div onKeyDown={(e) => e.key === 'Enter' && setF({})} style={{ cursor: 'pointer' }} title="Show all exhibitions" onClick={() => setF({})} role="button" tabIndex={0}>
                  <p style={{ fontFamily: 'var(--display)', fontSize: M ? 28 : 44, fontWeight: 700, lineHeight: 1.1, color: C.tp, margin: 0 }}>
                    {d.exhibitions.exhibitionsCount}
                    <span style={{ fontFamily: 'var(--font)', fontWeight: 500, marginLeft: 8, fontSize: 16, color: C.ts }}>exhibitions</span>
                  </p>
                </div>
                <p style={{ fontSize: M ? 12 : 13, color: C.ts, margin: 0 }}>
                  {es.firstYear ?? '–'} – {es.lastYear ?? '–'} · {es.recentShows} in the last 5 years
                </p>
              </div>
              {timeline}
            </div>
            <div style={{ background: C.border, height: 1 }} />
            <div style={{ flexWrap: M ? 'wrap' : undefined, gap: M ? 16 : 32, display: 'flex' }}>
              {column(
                'How much they count',
                bar('prestige', [
                  { n: bp.major || 0, c: rkA(0, 3), v: 'major', l: 'Major' },
                  { n: bp.notable || 0, c: rkA(1, 3), v: 'notable', l: 'Notable' },
                  { n: bp.standard || 0, v: 'standard', l: 'Standard', c: rkA(2, 3) },
                ]),
              )}
              {column(
                'Type of show',
                bar('type', [
                  { n: bt.solo || 0, c: rkB(0, 6), v: 'solo', l: 'Solo' },
                  { n: bt.group || 0, c: rkB(1, 6), v: 'group', l: 'Group' },
                  { n: bt.art_fair || 0, v: 'art_fair', l: 'Art fair', c: rkB(2, 6) },
                  { n: bt.biennale || 0, v: 'biennale', l: 'Biennale', c: rkB(3, 6) },
                  { n: bt.retrospective || 0, v: 'retrospective', l: 'Retrospective', c: rkB(4, 6) },
                  { n: bt.other || 0, c: rkB(5, 6), v: 'other', l: 'Other' },
                ]),
              )}
              {column(
                `Museum shows · ${es.institutionShows || 0}`,
                <>
                  {es.institutionShows ? (
                    bar('tier', [
                      { n: tiers['1'] || 0, c: rkC(0, 3), l: 'Global', v: 1 },
                      { l: 'Major Institutional', n: tiers['2'] || 0, c: rkC(1, 3), v: 2 },
                      { l: 'Regional & Emerging', n: tiers['3'] || 0, c: rkC(2, 3), v: 3 },
                    ])
                  ) : (
                    <p style={{ fontSize: 12, color: C.ts, margin: 0 }}>No shows at listed museums</p>
                  )}
                  {solo != null && (
                    <div style={{ display: 'flex' }}>
                      {solo ? (
                        <span {...fx('solomuseum', 1, { color: isOn('solomuseum', 1) ? C.tp : C.ts, textDecoration: 'underline dotted', flexBasis: '100%', fontSize: 11, marginTop: 2 })}>
                          {solo} solo museum show{solo === 1 ? '' : 's'}
                        </span>
                      ) : (
                        <p style={{ flexBasis: '100%', marginBottom: 0, fontSize: 11, marginTop: 2, color: C.ts }}>0 solo museum shows</p>
                      )}
                    </div>
                  )}
                </>,
              )}
            </div>
          </div>
        </div>
        <div style={{ padding: M ? '0 12px 8px' : '0 24px 12px', alignItems: 'center', flexWrap: 'wrap', display: 'flex', gap: 10 }}>
          {act.length ? (
            <>
              <p style={{ fontSize: 13, color: C.ts, margin: 0 }}>
                Showing <b style={{ color: C.tp }}>{list.length}</b> of {it.length} exhibitions
              </p>
              {act.map((x) => (
                <span
                  style={{ backgroundColor: A('var(--act)', '20'), padding: '2px 10px', color: 'var(--act)', cursor: 'pointer', fontWeight: 600, borderRadius: 6, fontSize: 12 }}
                  onKeyDown={(e) => e.key === 'Enter' && toggle(x.k, x.v)}
                  onClick={() => toggle(x.k, x.v)}
                  title="Remove this filter"
                  key={`${x.k}:${x.v}`}
                  role="button"
                  tabIndex={0}
                >
                  {label(x)} ✕
                </span>
              ))}
              <span style={{ color: 'var(--act)', padding: '2px 4px', cursor: 'pointer', fontWeight: 600, fontSize: 12 }} onKeyDown={(e) => e.key === 'Enter' && setF({})} onClick={() => setF({})} role="button" tabIndex={0}>
                Clear all
              </span>
            </>
          ) : (
            null
          )}
        </div>
      </>
    );
  }

  const shown = open ? list : list.slice(0, M ? 3 : 5);
  return (
    <SectionBox style={{ overflow: 'hidden' }}>
      <SectionHeader info="Select any part of the summary (a bar, a legend item, a year) to filter the list; select it again to clear it." title="Exhibition history" take={take} />
      {summary}
      <div style={{ padding: M ? '0 12px' : '0 24px' }}>
        <div style={{ padding: M ? '0 12px' : '0 20px', backgroundColor: C.card }} className="bs">
          {shown.map((e, i) => {
            const pr = PRESTIGE[e.prestige] || PRESTIGE.standard;
            const title = cleanTitle(e.title, e.venue);
            return (
              <div style={{ borderBottom: i === shown.length - 1 ? 'none' : `1px solid ${C.border}`, padding: '12px 0', display: 'flex', gap: 12 }} key={`${e.title}-${e.date}-${i}`}>
                <p style={{ fontSize: M ? 14 : 16, fontWeight: 600, flex: 'none', color: C.tp, width: 26, margin: 0 }}>{i + 1}.</p>
                <div style={{ flexDirection: 'column', display: 'flex', minWidth: 0, flex: 1, gap: 4 }}>
                  <div style={{ justifyContent: 'space-between', alignItems: 'flex-start', display: 'flex', gap: 12 }}>
                    {e.has_link && e.source_url ? (
                      <a style={{ fontSize: M ? 14 : 16, lineHeight: 1.35, fontWeight: 600, color: C.alt, minWidth: 0 }} title="Open the page that lists this exhibition" rel="noopener noreferrer" href={e.source_url} target="_blank" className="u">
                        {title}
                      </a>
                    ) : (
                      <span style={{ fontSize: M ? 14 : 16, lineHeight: 1.35, fontWeight: 600, color: C.tp, minWidth: 0 }}>{title}</span>
                    )}
                    {e.date && <span style={{ whiteSpace: 'nowrap', fontSize: 12, flex: 'none', color: C.ts }}>{e.date}</span>}
                  </div>
                  {e.venue && (
                    <p style={{ fontSize: M ? 12 : 13, color: C.ts, margin: 0 }}>
                      <span style={{ fontWeight: 600, color: C.tp }}>{e.venue}</span>
                      {e.type ? <span style={{ color: C.border }}> · </span> : null}
                      {TYPE_NAME[e.type] || e.type || ''}
                    </p>
                  )}
                  <div style={{ alignItems: 'center', flexWrap: 'wrap', display: 'flex', gap: 10 }}>
                    <Pill color={pr.c}>{pr.label}</Pill>
                    {e.venueTier && <Pill color={rkC(e.venueTier - 1, 3)}>{TIER[e.venueTier] || String(e.venueTierLabel || '').replace(/Museums$/, 'Museum')}</Pill>}
                    {e.credibility === 'high' ? (
                      <Pill color={C.alt}>Exhibition confirmed</Pill>
                    ) : e.credibility === 'low' ? (
                      <Pill color={C.ts}>Not confirmed</Pill>
                    ) : (
                      <Pill color={C.invalid}>One source only</Pill>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {many && !act.length && (
        <div style={{ width: M ? 'calc(100% - 24px)' : 'calc(100% - 48px)', marginLeft: M ? 12 : 24, marginTop: 8 }}>
          <ShowMoreBar onToggle={() => setMore(!more)} total={list.length} open={more} />
        </div>
      )}
      <div style={{ height: M ? 12 : 24 }} />
    </SectionBox>
  );
};
