/**
 * 4. Articles & interviews: a summary panel (count, recognised outlets out of all pieces with the
 * coverage level, publication years; source and kind) whose parts filter the list; rows newest
 * first with outlet, date, kind, source and language; "other" mentions folded away at the end.
 */
import { CSSProperties, ReactNode, useState } from 'react';

import { SectionHeader, ShowMoreBar, YearLabels, SectionBox, NoInfo, Icon, Pill } from './shared';
import { BreakdownBar, type BarPart } from './BreakdownBar';
import { byNewest, fmtDate, useM, A, C } from './util';
import { rkA, rkB } from '../ramp';

type Filter = { v: number | string; k: string };

// Order sets the bar, the legend and the shade (darkest = most credible); an array, so key sorting
// can't reshuffle the shades
const SOURCE_ORDER = ['recognised_press', 'press', 'institution', 'blog', 'other'];
const SOURCE_NAME: Record<string, string> = { recognised_press: 'Recognised press', institution: 'Institution', press: 'Press', other: 'Other', blog: 'Blog' };
const SOURCE: Record<string, { l: string; c: string }> = Object.fromEntries(SOURCE_ORDER.map((k, i) => [k, { c: rkA(i, SOURCE_ORDER.length), l: SOURCE_NAME[k] }]));
const KIND: Record<string, string> = { interview: 'Interview', article: 'Article' };
const LANG: Record<string, string> = {
  pt: 'Portuguese',
  uk: 'Ukrainian',
  ja: 'Japanese',
  ka: 'Georgian',
  hy: 'Armenian',
  ru: 'Russian',
  it: 'Italian',
  es: 'Spanish',
  zh: 'Chinese',
  tr: 'Turkish',
  fa: 'Persian',
  fr: 'French',
  de: 'German',
  ko: 'Korean',
  he: 'Hebrew',
  ar: 'Arabic',
  pl: 'Polish',
  nl: 'Dutch',
};
const LIMIT = 5;
const dimOf = (k: string) => (k === 'undated' ? 'year' : k);
const yearOf = (a: any) => {
  const m = String(a.published_date || '').match(/^(\d{4})/);
  return m ? Number(m[1]) : null;
};

export const ArticlesInterviews = ({ items, take, d }: { take?: string; items: any[]; d: any }) => {
  const M = useM();
  const [F, setF] = useState<Record<string, Filter>>({});
  const [more, setMore] = useState(false);
  const [others, setOthers] = useState(false);
  const ai = d.articlesInterviews || {};
  const cov = ai.coverage ?? ai.credibility;
  const it = items;
  if (!it.length)
    return (
      <SectionBox>
        <SectionHeader desc="Media Intelligence Report" title="Articles & interviews" take={take} />
        <div style={{ padding: M ? 12 : '0 24px 24px 24px' }}>
          <div style={{ height: 68 }}>
            <NoInfo />
          </div>
        </div>
      </SectionBox>
    );

  const act = Object.values(F);
  const one = (a: any, x: Filter) =>
    x.k === 'src' ? a.source_type === x.v : x.k === 'kind' ? a.type === x.v : x.k === 'year' ? yearOf(a) === x.v : x.k === 'undated' ? !yearOf(a) : true;
  const listFor = (k: string) => it.filter((a) => act.every((x) => dimOf(x.k) === dimOf(k) || one(a, x)));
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
  const fxFor =
    (k: string) =>
    (v: number | string, style: CSSProperties = {}) => ({
      onKeyDown: (e: React.KeyboardEvent) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), toggle(k, v)),
      style: { opacity: dim(k, v) ? 0.4 : 1, transition: 'opacity .2s', cursor: 'pointer', ...style },
      onClick: () => toggle(k, v),
      'aria-pressed': isOn(k, v),
      role: 'button',
      tabIndex: 0,
    });
  const cnt = (fn: (a: any) => boolean) => it.filter(fn).length;
  const cntIn = (k: string, fn: (a: any) => boolean) => listFor(k).filter(fn).length;
  const label = (x: Filter) => (x.k === 'src' ? SOURCE[x.v as string]?.l : x.k === 'kind' ? `${KIND[x.v as string]}s` : x.k === 'year' ? `${x.v}` : 'without a date');

  // publication years
  const yrs: Record<number, number> = {};
  const yrsF: Record<number, number> = {};
  it.forEach((a) => {
    const y = yearOf(a);
    if (y) yrs[y] = (yrs[y] || 0) + 1;
  });
  listFor('year').forEach((a) => {
    const y = yearOf(a);
    if (y) yrsF[y] = (yrsF[y] || 0) + 1;
  });
  const ys = Object.keys(yrs).map(Number);
  const crY = cross('year');
  const years: number[] = [];
  if (ys.length) for (let y = Math.min(...ys); y <= Math.max(...ys); y++) years.push(y);
  const maxN = Math.max(1, ...Object.values(yrs));
  const undated = cnt((a) => !yearOf(a));
  const fxYear = fxFor('year');
  const yearsCol = years.length ? (
    <>
      <div style={{ gridTemplateColumns: `repeat(${years.length},minmax(0,1fr))`, display: 'grid', columnGap: 3, rowGap: 4 }}>
        {years.map((y, i) => {
          const n = yrs[y] || 0;
          const m = yrsF[y] || 0;
          const style: CSSProperties = {
            backgroundColor: n ? (crY ? A('var(--r1)', '40') : 'var(--r1)') : C.border,
            height: n ? `${Math.max(6, (n / maxN) * 48)}px` : '2px',
            opacity: crY && n && !m ? 0.5 : undefined,
            borderRadius: '3px 3px 0 0',
            position: 'relative',
            overflow: 'hidden',
            gridColumn: i + 1,
            alignSelf: 'end',
            gridRow: 1,
          };
          return n ? (
            <div title={`${y}: ${crY ? `${m} of ` : ''}${n} · click to filter`} key={y} {...fxYear(y, style)}>
              {crY && m > 0 && <div style={{ height: `${(m / n) * 100}%`, background: 'var(--r1)', position: 'absolute', bottom: 0, right: 0, left: 0 }} />}
            </div>
          ) : (
            <div style={style} key={y} />
          );
        })}
        <div style={{ gridColumn: 1, gridRow: 1, height: 48 }} />
        <YearLabels isOn={(y) => isOn('year', y)} years={years} labelPx={22} size={9} row={2} short />
      </div>
      {undated > 0 && (
        <span {...fxFor('undated')(1, { textDecoration: 'underline dotted', fontSize: 11, marginTop: 6, color: C.ts })}>
          {crY ? `${cntIn('year', (a) => !yearOf(a))} of ` : ''}
          {undated} without a date
        </span>
      )}
    </>
  ) : null;

  const rec = cnt((a) => a.source_type === 'recognised_press');
  const pressOrInst = cnt((a) => a.source_type === 'press' || a.source_type === 'institution');
  const why =
    cov === 'High' || rec
      ? `${rec} from recognised outlet${rec === 1 ? '' : 's'}`
      : cov === 'Medium'
        ? `${pressOrInst} press or institution pieces`
        : `${pressOrInst} press or institution piece${pressOrInst === 1 ? '' : 's'}, no recognised outlet`;
  const ints = cnt((a) => a.type === 'interview');
  const kpi = (val: ReactNode, labelText: string, detail: string, extra: Record<string, any> = {}) => (
    <div {...extra} style={{ justifyContent: 'center', flexDirection: 'column', display: 'flex', minWidth: 0, gap: 2, ...(extra.style || {}) }}>
      <p style={{ fontFamily: 'var(--display)', fontSize: M ? 28 : 40, fontWeight: 700, lineHeight: 1.1, color: C.tp, margin: 0 }}>{val}</p>
      <p style={{ fontWeight: 500, fontSize: 16, color: C.tp, margin: 0 }}>{labelText}</p>
      <p style={{ fontSize: 13, color: C.ts, margin: 0 }}>{detail}</p>
    </div>
  );
  const rule = <div style={M ? { background: C.border, height: 1 } : { background: C.border, width: 1 }} />;
  const column = (title: string, inner: ReactNode, grow = 1) => (
    <div style={{ minWidth: M ? '100%' : 0, flexDirection: 'column', display: 'flex', flex: grow, gap: 10 }}>
      <p style={{ fontWeight: 600, fontSize: 12, color: C.tp, margin: 0 }}>{title}</p>
      {inner}
    </div>
  );
  const srcParts: BarPart[] = SOURCE_ORDER.map((k) => ({ m: cntIn('src', (a) => a.source_type === k), n: cnt((a) => a.source_type === k), l: SOURCE[k].l, c: SOURCE[k].c, v: k }));
  const kindKeys = Object.keys(KIND);
  const kindParts: BarPart[] = kindKeys.map((k, i) => ({ m: cntIn('kind', (a) => a.type === k), n: cnt((a) => a.type === k), c: rkB(i, kindKeys.length), l: `${KIND[k]}s`, v: k }));

  const shown = it.filter((a) => act.every((x) => one(a, x))).sort(byNewest((a: any) => a.published_date));
  const main = act.length ? shown : shown.filter((a) => a.source_type !== 'other');
  const otherList = act.length ? [] : shown.filter((a) => a.source_type === 'other');
  const cut = !act.length && !more && main.length > LIMIT;
  const mainRows = cut ? main.slice(0, LIMIT) : main;

  const row = (a: any, last: boolean, faded: boolean) => {
    const src = SOURCE[a.source_type];
    const meta = [
      <span style={{ fontWeight: 600, color: C.tp }} key="o">
        {a.outlet || ''}
      </span>,
      a.published_date ? fmtDate(a.published_date) : null,
      KIND[a.type] || a.type,
    ].filter(Boolean);
    return (
      <div style={{ borderBottom: last ? 'none' : `1px solid ${C.border}`, opacity: faded ? 0.6 : 1, padding: '12px 0', display: 'flex', gap: 12 }} key={`${a.url}-${a.title}`}>
        <p style={{ fontSize: M ? 14 : 16, fontWeight: 600, flex: 'none', color: C.tp, width: 26, margin: 0 }}>{shown.indexOf(a) + 1}.</p>
        <div style={{ flexDirection: 'column', display: 'flex', minWidth: 0, flex: 1, gap: 3 }}>
          <div style={{ justifyContent: 'space-between', alignItems: 'flex-start', display: 'flex', gap: 12 }}>
            <a style={{ fontSize: M ? 14 : 16, lineHeight: 1.35, fontWeight: 600, color: C.alt, minWidth: 0 }} rel="noopener noreferrer" target="_blank" className="u" href={a.url}>
              {a.title}
            </a>
            <div style={{ display: 'flex', flex: 'none', gap: 6 }}>
              {a.language && a.language !== 'en' && (
                <span title={`The page is in ${LANG[a.language] || a.language}; the title is translated`} className="lang-badge">
                  In {LANG[a.language] || String(a.language).toUpperCase()}
                </span>
              )}
              <Pill color={src?.c || C.secondary}>{src?.l || a.source_type}</Pill>
            </div>
          </div>
          {a.original_title && (
            <p style={{ fontSize: 13, color: C.ts, margin: 0 }} lang={a.language || undefined} title="Original title" dir="auto">
              {a.original_title}
            </p>
          )}
          <p style={{ fontSize: M ? 12 : 13, color: C.ts, margin: 0 }}>
            {meta.map((x, i) => (
              <span key={i}>
                {i > 0 && <span style={{ color: C.border }}> · </span>}
                {x}
              </span>
            ))}
          </p>
          {a.description && <p style={{ fontSize: M ? 13 : 14, lineHeight: 1.55, color: C.ts, margin: 0 }}>{a.description}</p>}
        </div>
      </div>
    );
  };

  return (
    <SectionBox>
      <SectionHeader info="Select any part of the summary (a bar, a legend item, a year) to filter the list; select it again to clear it." desc="Media Intelligence Report" title="Articles & interviews" take={take} />
      <div style={{ padding: M ? '0 12px 12px' : '0 24px 16px' }}>
        <div style={{ padding: M ? 12 : '20px 24px', backgroundColor: C.card, flexDirection: 'column', gap: M ? 14 : 18, display: 'flex' }} className="bs">
          <div style={{ flexDirection: M ? 'column' : 'row', alignItems: 'stretch', gap: M ? 16 : 32, display: 'flex' }}>
            {kpi(it.length, 'articles and interviews', `${ints} interview${ints === 1 ? '' : 's'} · ${it.length - ints} article${it.length - ints === 1 ? '' : 's'}`, {
              onKeyDown: (e: React.KeyboardEvent) => e.key === 'Enter' && setF({}),
              title: 'Show everything',
              onClick: () => setF({}),
              className: 'kpi-click',
              role: 'button',
              tabIndex: 0,
            })}
            {rule}
            {kpi(
              <>
                {rec}
                <span style={{ fontSize: '.55em', color: C.ts }}>/{it.length}</span>
              </>,
              `${cov} press coverage`,
              rec ? `from recognised outlet${rec === 1 ? '' : 's'}` : why,
              { title: 'How well serious outlets cover the artist, judged on the whole list, not on single articles' },
            )}
            {yearsCol && (
              <>
                {rule}
                <div style={{ justifyContent: 'flex-end', flexDirection: 'column', display: 'flex', minWidth: 0, flex: 1, gap: 8 }}>
                  <p style={{ fontWeight: 600, fontSize: 12, color: C.tp, margin: 0 }}>Published</p>
                  {yearsCol}
                </div>
              </>
            )}
          </div>
          <div style={{ background: C.border, height: 1 }} />
          <div style={{ flexWrap: M ? 'wrap' : undefined, gap: M ? 16 : 32, display: 'flex' }}>
            {column(`Source · ${ai.prioritySourcePercent ?? 0}% recognised outlets`, <BreakdownBar isOn={(v) => isOn('src', v)} cross={cross('src')} fx={fxFor('src')} parts={srcParts} />, 2)}
            {column('Kind', <BreakdownBar isOn={(v) => isOn('kind', v)} cross={cross('kind')} fx={fxFor('kind')} parts={kindParts} />, 1)}
          </div>
        </div>
      </div>
      <div style={{ padding: M ? '0 12px 8px' : '0 24px 12px', alignItems: 'center', flexWrap: 'wrap', display: 'flex', gap: 10 }}>
        {act.length ? (
          <>
            <p style={{ fontSize: 13, color: C.ts, margin: 0 }}>
              Showing <b style={{ color: C.tp }}>{shown.length}</b> of {it.length}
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
      <div style={{ padding: M ? '0 12px' : '0 24px' }}>
        <div style={{ padding: M ? '0 12px' : '0 20px', backgroundColor: C.card }} className="bs">
          {mainRows.map((a, i) => row(a, i === mainRows.length - 1 && !cut && !otherList.length, false))}
          {otherList.length > 0 && !cut && (
            <>
              {others && otherList.map((a, i) => row(a, i === otherList.length - 1, true))}
              <div style={{ borderTop: `1px solid ${C.border}`, padding: '10px 0' }}>
                <button
                  style={{ background: 'transparent', alignItems: 'center', cursor: 'pointer', font: 'inherit', display: 'flex', fontWeight: 500, fontSize: 13, color: C.ts, padding: 0, border: 0, gap: 6 }}
                  onClick={() => setOthers(!others)}
                  aria-expanded={others}
                  type="button"
                >
                  {others ? 'Hide' : 'Show'} {otherList.length} other mention{otherList.length === 1 ? '' : 's'}{' '}
                  <span style={{ fontSize: 11 }}>(price guides, brand and design blogs; not counted for credibility)</span>
                  <Icon name={others ? 'caretUp' : 'caretDown'} color={C.ts} size={14} />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
      {!act.length && main.length > LIMIT && (
        <div style={{ width: M ? 'calc(100% - 24px)' : 'calc(100% - 48px)', marginLeft: M ? 12 : 24, marginTop: 8 }}>
          <ShowMoreBar onToggle={() => setMore(!more)} total={main.length} open={more} />
        </div>
      )}
      <div style={{ height: M ? 12 : 24 }} />
    </SectionBox>
  );
};
