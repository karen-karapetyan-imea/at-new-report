/**
 * 9. Market: eight figures (global and local AMI, career stage, momentum | demand, liquidity,
 * volatility, record), demand against the market by year, why these scores and the risks with what
 * each rests on, the market details with prices by medium, the artist's market context, key insights
 * and the institutional research.
 */
import { CSSProperties, ReactNode } from 'react';

import { InstitutionalResearch } from './InstitutionalResearch';
import { SectionHeader, SectionBox } from './shared';
import { safeHTML, fmtN, useM, A, C } from './util';

const GOOD = C.alt;
const MID = C.primary;
const BAD = C.invalid;
const riskC = (v?: string) => (v === 'Low' ? GOOD : v === 'High' ? BAD : MID);
const amiC = (v?: string) => (v === 'Excellent' || v === 'Very Good' ? GOOD : v === 'Good' ? MID : v === 'Fair' ? C.warning : v === 'Poor' ? BAD : C.tp);
const demC = (v?: string) => (v === 'Heated' || v === 'Strong' ? GOOD : v === 'Soft' || v === 'Weak' ? BAD : MID);
const volC = (v?: string) => (v === 'Low' ? GOOD : v === 'High' ? BAD : MID);
const pctTxt = (v: number) => `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v).toFixed(1)}%`;
const kUsd = (v: number) => (v >= 1e6 ? `$${(v / 1e6).toFixed(1).replace(/\.0$/, '')}M` : v >= 1e3 ? `$${Math.round(v / 1e3)}K` : `$${Math.round(v)}`);

const Pill = ({ t, c }: { t?: string; c: string }) =>
  t ? <span style={{ backgroundColor: A(c, '20'), display: 'inline-flex', whiteSpace: 'nowrap', padding: '3px 10px', fontWeight: 600, borderRadius: 4, fontSize: 12, color: c }}>{t}</span> : null;
const Head = ({ children }: { children: ReactNode }) => (
  <p style={{ textTransform: 'uppercase', letterSpacing: '.06em', fontWeight: 600, fontSize: 12, color: C.tp, margin: 0 }}>{children}</p>
);
const Html = ({ h }: { h: unknown }) => <div dangerouslySetInnerHTML={{ __html: safeHTML(h) }} className="html-c" />;

const NAME: Record<string, string> = {
  sculpture_object: 'Sculpture & objects',
  work_on_paper: 'Works on paper',
  other: 'Other or not stated',
  mixed_media: 'Mixed media',
  photograph: 'Photographs',
  painting: 'Paintings',
  textile: 'Textiles',
  print: 'Prints',
};
const ownMedium = (md: string) =>
  /photo/.test(md)
    ? 'photograph'
    : /print|lithograph|etching|screen|serigraph|woodcut|giclee|offset/.test(md)
      ? 'print'
      : /sculpt|bronze|ceramic|resin|object/.test(md)
        ? 'sculpture_object'
        : /paint|oil|acrylic|canvas|tempera/.test(md)
          ? 'painting'
          : /paper|drawing|gouache|watercolou?r|pastel|pencil|ink|charcoal/.test(md)
            ? 'work_on_paper'
            : /mixed/.test(md)
              ? 'mixed_media'
              : '';

/** Recent sales per medium on one shared log scale; the work's own medium carries the estimate. */
const ByMedium = ({ api, d, M }: { M: boolean; api: any; d: any; }) => {
  const rows: any[] = (api.price_by_medium || []).filter((r: any) => r.sales > 0);
  if (rows.length < 2) return null;
  const own = ownMedium(String(d.artworkDetails?.medium || '').toLowerCase());
  const est = d.priceEstimate?._estimated_value_raw || 0;
  const lo = Math.min(...rows.map((r) => r.low_usd));
  const hi = Math.max(...rows.map((r) => r.high_usd), est || 0);
  const L = Math.log(Math.max(lo, 1));
  const H = Math.log(Math.max(hi, lo + 1));
  const pos = (v: number) => ((Math.log(Math.max(v, 1)) - L) / (H - L || 1)) * 100;
  const cols = M ? 'minmax(0,1.2fr) 44px minmax(0,1fr)' : 'minmax(0,1.3fr) 60px 90px minmax(0,2.4fr) 150px';
  const strip = (r: any) => (
    <div style={{ minWidth: M ? 90 : 160, position: 'relative', height: 14 }} aria-hidden="true">
      <span style={{ width: `${Math.max(pos(r.high_usd) - pos(r.low_usd), 0.6)}%`, background: A('var(--r1)', '55'), left: `${pos(r.low_usd)}%`, position: 'absolute', borderRadius: 1, height: 2, top: 6 }} />
      <span style={{ left: `${pos(r.median_usd)}%`, background: 'var(--r1)', position: 'absolute', borderRadius: '50%', marginLeft: -5, height: 10, width: 10, top: 2 }} />
      {r.medium === own && !!est && <span style={{ background: 'var(--price)', left: `${pos(est)}%`, position: 'absolute', marginLeft: -1.5, borderRadius: 1, height: 16, width: 3, top: -1 }} title={`This work's estimate ${kUsd(est)}`} />}
    </div>
  );
  return (
    <div style={{ flexDirection: 'column', display: 'flex', marginTop: 4 }}>
      <p style={{ margin: '0 0 8px', fontWeight: 600, fontSize: 12, color: C.tp }}>
        By medium, auction and marketplace sales
        {!!est && !!own && rows.some((r) => r.medium === own) && (
          <span style={{ fontWeight: 400, color: C.ts }}>
            {' · '}
            <span style={{ background: 'var(--price)', display: 'inline-block', verticalAlign: -1, marginRight: 4, height: 11, width: 3 }} />
            this work&apos;s estimate
          </span>
        )}
      </p>
      <div style={{ gridTemplateColumns: cols, padding: '0 10px', gap: M ? 8 : 14, display: 'grid', fontSize: 11, color: C.ts }}>
        <span>Medium</span>
        <span style={{ textAlign: 'right' }}>Sales</span>
        {!M && <span style={{ textAlign: 'right' }}>Median</span>}
        <span>{M ? 'Median · range' : 'Range, median dot'}</span>
        {!M && <span style={{ textAlign: 'right' }}>Low – high</span>}
      </div>
      {rows.map((r) => {
        const mine = r.medium === own;
        return (
          <div
            style={{
              backgroundColor: mine ? A('var(--act)', '0d') : 'transparent',
              boxShadow: mine ? 'inset 3px 0 0 var(--act)' : 'none',
              borderTop: `1px solid ${C.border}`,
              gridTemplateColumns: cols,
              alignItems: 'center',
              padding: '9px 10px',
              gap: M ? 8 : 14,
              display: 'grid',
            }}
            key={r.medium}
          >
            <span style={{ fontWeight: mine ? 700 : 500, fontSize: 14, color: C.tp }}>
              {NAME[r.medium] || r.medium}
              {mine && <span style={{ color: 'var(--act)', display: 'block', fontWeight: 500, fontSize: 11 }}>this work&apos;s medium</span>}
            </span>
            <span style={{ fontVariantNumeric: 'tabular-nums', textAlign: 'right', fontSize: 14, color: C.ts }}>{r.sales}</span>
            {!M && <span style={{ fontVariantNumeric: 'tabular-nums', textAlign: 'right', fontWeight: 700, fontSize: 14, color: C.tp }}>{kUsd(r.median_usd)}</span>}
            {M ? (
              <div>
                {strip(r)}
                <span style={{ fontSize: 12, color: C.ts }}>
                  {kUsd(r.median_usd)} · {kUsd(r.low_usd)}–{kUsd(r.high_usd)}
                </span>
              </div>
            ) : (
              strip(r)
            )}
            {!M && (
              <span style={{ fontVariantNumeric: 'tabular-nums', textAlign: 'right', fontSize: 12, color: C.ts }}>
                {kUsd(r.low_usd)} – {kUsd(r.high_usd)}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
};

/** Bars above or below the market's usual result, one per year. */
const DemandChart = ({ hist, M }: { hist: any[]; M: boolean }) => {
  if (!hist.length) return null;
  const W = 980;
  const H = 300;
  const L = 60;
  const R = 24;
  const Tp = 22;
  const B = 32;
  const vs = hist.map((h) => Number(h.value) || 0);
  const mx = Math.max(...vs.map(Math.abs));
  const st = mx > 60 ? 25 : mx > 30 ? 10 : 5;
  const hi = Math.ceil((Math.max(0, ...vs) + st * 0.35) / st) * st;
  const lo = Math.floor((Math.min(0, ...vs) - st * 0.35) / st) * st;
  const y = (v: number) => Tp + ((hi - v) * (H - Tp - B)) / (hi - lo || 1);
  const bw = (W - L - R) / hist.length;
  const ticks: number[] = [];
  for (let v = lo; v <= hi; v += st) if (v !== 0) ticks.push(v);
  const barPath = (x0: number, w: number, v: number) => {
    const y0 = y(0);
    const y1 = y(v);
    const hgt = Math.abs(y1 - y0);
    if (hgt < 1) return `M${x0},${y0}h${w}`;
    const rr = Math.min(5, w / 2, hgt);
    return v >= 0
      ? `M${x0},${y0}V${y1 + rr}Q${x0},${y1} ${x0 + rr},${y1}H${x0 + w - rr}Q${x0 + w},${y1} ${x0 + w},${y1 + rr}V${y0}Z`
      : `M${x0},${y0}V${y1 - rr}Q${x0},${y1} ${x0 + rr},${y1}H${x0 + w - rr}Q${x0 + w},${y1} ${x0 + w},${y1 - rr}V${y0}Z`;
  };
  return (
    <div style={{ padding: M ? 12 : '18px 20px', backgroundColor: C.card, flexDirection: 'column', display: 'flex', gap: 6 }} className="bs">
      <p style={{ fontWeight: 600, fontSize: 15, margin: 0 }}>Demand against the market, by year</p>
      <p style={{ maxWidth: '80ch', fontSize: 12, color: C.ts, margin: 0 }}>
        How the artist&apos;s lots sold against their estimates, compared with the market&apos;s usual result: above the line they sold better than the market, below it worse.
      </p>
      <div style={{ marginTop: 6 }} className="chart">
        <svg aria-label="Demand against the market by year" viewBox={`0 0 ${W} ${H}`} role="img">
          {ticks.map((v) => (
            <g key={v}>
              <line stroke="var(--border)" strokeOpacity={0.45} x2={W - R} y1={y(v)} y2={y(v)} x1={L} />
              <text textAnchor="end" fill="var(--ts)" fontSize={11} y={y(v) + 4} x={L - 10}>
                {v > 0 ? '+' : ''}
                {v}%
              </text>
            </g>
          ))}
          {hist.map((h, i) => {
            const w = Math.min(44, bw * 0.42);
            const x0 = L + i * bw + (bw - w) / 2;
            const v = Number(h.value) || 0;
            return (
              <g key={h.label}>
                <path fill={v >= 0 ? 'var(--for)' : 'var(--against)'} d={barPath(x0, w, v)} fillOpacity={0.85}>
                  <title>{`${h.label}: ${pctTxt(v)} against the market`}</title>
                </path>
                <text textAnchor="middle" fill="var(--ts)" x={x0 + w / 2} fontSize={12} y={H - 9}>
                  {h.label}
                </text>
              </g>
            );
          })}
          <line strokeOpacity={0.55} stroke="var(--tp)" strokeWidth={1.5} x2={W - R} y1={y(0)} y2={y(0)} x1={L} />
        </svg>
      </div>
    </div>
  );
};

export const MarketSection = ({ riskReasons, take, d }: { riskReasons: Record<string, string>; take?: string; d: any }) => {
  const M = useM();
  const mi = d.marketIntelligence;
  if (!mi) return null;
  const mc = mi.artistMarketContext || {};
  const api = d.artistPerformanceIndex;
  const big: CSSProperties = { fontVariantNumeric: 'tabular-nums', fontFamily: 'var(--display)', fontSize: M ? 26 : 34, fontWeight: 700, lineHeight: 1.1, margin: 0 };
  const unit = (t: string) => <span style={{ fontSize: M ? 13 : 16, fontWeight: 600, color: C.ts }}>{t}</span>;
  const fig = (v: ReactNode, col: string, label: string, extra?: ReactNode, detail?: ReactNode, tip?: string) => (
    <div style={{ flexDirection: 'column', display: 'flex', minWidth: 0, gap: 4 }} title={tip}>
      <div style={{ alignItems: 'center', flexWrap: 'wrap', display: 'flex', gap: 10 }}>
        <p style={{ ...big, color: col }}>{v}</p>
        {extra}
      </div>
      <p style={{ fontWeight: 500, fontSize: 13, color: C.tp, margin: 0 }}>{label}</p>
      {detail && <p style={{ fontSize: 12, color: C.ts, margin: 0 }}>{detail}</p>}
    </div>
  );

  // momentum on a 3-10 scale, neutral at 6.5
  const ms = Number(mi.momentum_score);
  const hasMs = Number.isFinite(ms);
  const momLabel = ms < 5 ? 'Weak' : ms < 6 ? 'Soft' : ms <= 7 ? 'Neutral' : ms < 8.5 ? 'Strong' : 'Very strong';
  const momC = ms < 6 ? BAD : ms <= 7 ? C.ts : GOOD;
  const momentum = (
    <div style={{ flexDirection: 'column', display: 'flex', minWidth: 0, gap: 4 }}>
      <div style={{ alignItems: 'baseline', display: 'flex', gap: 8 }}>
        <p style={{ ...big, color: hasMs ? momC : C.tp }}>
          {hasMs ? ms.toFixed(1) : '–'}
          {hasMs && unit(' / 10')}
        </p>
        {hasMs && <Pill t={momLabel} c={momC} />}
      </div>
      <p style={{ fontWeight: 500, fontSize: 13, color: C.tp, margin: 0 }}>Momentum</p>
      {hasMs && (
        <>
          <div style={{ background: `linear-gradient(90deg,${A(BAD, '55')},${A(C.ts, '35')} 50%,${A(GOOD, '55')})`, position: 'relative', borderRadius: 4, marginTop: 4, height: 8 }}>
            <span style={{ left: `${(3.5 / 7) * 100}%`, position: 'absolute', background: C.ts, height: 14, width: 2, top: -3 }} title="neutral 6.5" />
            <span
              style={{ left: `calc(${((Math.max(3, Math.min(10, ms)) - 3) / 7) * 100}% - 6px)`, border: `2px solid ${C.card}`, position: 'absolute', borderRadius: '50%', background: momC, height: 12, width: 12, top: -3 }}
            />
          </div>
          <div style={{ justifyContent: 'space-between', display: 'flex', fontSize: 10, marginTop: 2, color: C.ts }}>
            <span>3</span>
            <span>6.5</span>
            <span>10</span>
          </div>
        </>
      )}
    </div>
  );

  const figs: ReactNode[] = [
    fig(mi.ami ?? '–', amiC(mi.ami_label), 'AMI · global market', <Pill c={amiC(mi.ami_label)} t={mi.ami_label} />, "the artist's standing across markets", 'Arty Traders Market Index: auction market, public coverage, museum collections, galleries and exhibitions'),
    fig(mi.local_ami ?? '–', amiC(mi.local_ami_label), `Local AMI · ${mi.local_ami_country || 'home market'}`, <Pill c={amiC(mi.local_ami_label)} t={mi.local_ami_label} />, "the same index in the artist's home market"),
    fig(mc.career_stage || '–', C.tp, 'Career stage', null, mc.career_stage_description || ''),
    momentum,
  ];
  if (api) {
    const dvm = Number(api.demand_vs_market) || 0;
    const pctFig = api.index_basis === 'marketplace' && api.demand_pct != null;
    figs.push(
      pctFig
        ? fig(<>{Math.round(api.demand_pct)}{unit('th pct')}</>, C.tp, 'Demand vs market', <Pill c={demC(api.demand_label)} t={api.demand_label} />, `stronger than ${Math.round(api.demand_pct)}% of artists, marketplace`)
        : fig(pctTxt(dvm * 100), dvm < 0 ? BAD : GOOD, 'Demand vs market', <Pill c={demC(api.demand_label)} t={api.demand_label} />, api.demand_pct != null ? `stronger than ${Math.round(api.demand_pct)}% of artists` : ''),
      fig(
        api.liquidity_pct != null ? <>{Math.round(api.liquidity_pct)}{unit('th pct')}</> : '–',
        C.tp,
        'Liquidity',
        null,
        !api.sales_velocity && api.marketplace_sales ? `${api.marketplace_sales} marketplace sales, none at auction` : `${api.sales_velocity ?? 0} auction sales a year`,
      ),
      fig(
        api.volatility_label || '–',
        volC(api.volatility_label),
        'Volatility',
        null,
        api.volatility_label === 'No Data' ? 'needs dated auction sales; listings carry no date' : `last ${String(api.volatility_period || '3Y').replace('Y', ' years')}, size-adjusted`,
      ),
      fig(api.record_sale_usd ? kUsd(api.record_sale_usd) : '–', C.tp, 'Record sale', null, api.record_sale_usd ? <em>{api.record_sale_title || ''}</em> : 'no sale on record'),
    );
  }
  const cols = M ? 2 : 4;
  const figGrid = (
    <div style={{ gridTemplateColumns: `repeat(${cols},minmax(0,1fr))`, padding: M ? '14px 12px' : '22px 24px', backgroundColor: C.card, display: 'grid', rowGap: 22 }} className="bs">
      {figs.map((f, i) => (
        <div style={{ borderLeft: i % cols ? `1px solid ${C.border}` : 'none', paddingLeft: i % cols ? (M ? 12 : 24) : 0, paddingRight: M ? 6 : 16, minWidth: 0 }} key={i}>
          {f}
        </div>
      ))}
    </div>
  );

  const why = (
    <div style={{ padding: M ? 12 : '18px 20px', backgroundColor: C.card, flexDirection: 'column', display: 'flex', minWidth: 0, gap: 12 }} className="bs">
      <Head>Why these scores</Head>
      <div>
        <p style={{ fontWeight: 600, marginBottom: 2, fontSize: 12, marginTop: 0, color: C.tp }}>Global market</p>
        <p style={{ lineHeight: 1.6, fontSize: 13, color: C.ts, margin: 0 }}>{mi.ami_reasoning || ''}</p>
      </div>
      <div>
        <p style={{ fontWeight: 600, marginBottom: 2, fontSize: 12, marginTop: 0, color: C.tp }}>Home market · {mi.local_ami_country || ''}</p>
        <p style={{ lineHeight: 1.6, fontSize: 13, color: C.ts, margin: 0 }}>{mi.local_ami_reasoning || ''}</p>
      </div>
    </div>
  );
  const risk = (name: string, v: string, reason?: string) => (
    <div style={{ gridTemplateColumns: '92px auto 1fr', borderTop: `1px solid ${C.border}`, alignItems: 'center', padding: '10px 0', display: 'grid', gap: 12 }} key={name}>
      <p style={{ fontWeight: 600, fontSize: 13, margin: 0 }}>{name}</p>
      <Pill c={riskC(v)} t={v || '–'} />
      <p style={{ fontSize: 12, color: C.ts, minWidth: 0, margin: 0 }}>{reason || ''}</p>
    </div>
  );
  const risks = (
    <div style={{ padding: M ? 12 : '18px 20px', backgroundColor: C.card, flexDirection: 'column', display: 'flex', minWidth: 0 }} className="bs">
      <div style={{ justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6, display: 'flex', gap: 8 }}>
        <Head>Risks</Head>
        <p style={{ fontSize: 11, color: C.ts, margin: 0 }}>{mi.risk_basis === 'auction_sales' ? "from the artist's auction sales" : 'from where the artist is sold'}</p>
      </div>
      {risk('Market', mi.market_risk, riskReasons.market)}
      {risk('Artist', mi.artist_risk, riskReasons.artist)}
      {risk('Artwork', mi.artwork_risk, riskReasons.artwork)}
      {risk('Liquidity', mi.liquidity_risk, riskReasons.liquidity)}
    </div>
  );

  const det = (l: string, v: ReactNode, sub?: string) => (
    <div style={{ flex: M ? '1 1 45%' : '1', flexDirection: 'column', display: 'flex', minWidth: 0, gap: 2 }}>
      <p style={{ fontWeight: 500, fontSize: 12, color: C.ts, margin: 0 }}>{l}</p>
      <p style={{ fontVariantNumeric: 'tabular-nums', fontSize: M ? 17 : 20, fontWeight: 700, margin: 0 }}>{v}</p>
      {sub && <p style={{ fontSize: 12, color: C.ts, margin: 0 }}>{sub}</p>}
    </div>
  );
  const med = api?.median_price_usd;
  const details = api ? (
    <div style={{ padding: M ? 12 : '18px 20px', backgroundColor: C.card, flexDirection: 'column', display: 'flex', gap: 14 }} className="bs">
      <Head>Market details</Head>
      <div style={{ gap: M ? 14 : 24, flexWrap: 'wrap', display: 'flex' }}>
        {med && med !== '-' ? det('Median sale price', `$${fmtN(med)}`, `auction and marketplace sales · average $${fmtN(api.avg_price_usd)}`) : det('Average sale price', `$${fmtN(api.avg_price_usd)}`, 'pulled up by the record sales')}
        {det('Price range', api.price_range || '–', 'last 5 years')}
        {api.sales_count != null ? det('Sales', fmtN(api.sales_count), 'auction, last 5 years, and marketplace') : det('Works tracked', fmtN(api.total_works_tracked), 'auction and marketplace')}
        {det('Sales a year', api.sales_velocity ?? '–', 'at auction, last 3 years')}
        {det('Public presence', api.public_presence_label || '–', `museums, galleries, auctions, Wikipedia and social media · ${api.public_presence_score ?? '–'}/100`)}
      </div>
      <ByMedium api={api} M={M} d={d} />
    </div>
  ) : null;

  const insights: any[] = api?.key_market_insights || [];
  return (
    <SectionBox>
      <SectionHeader title="The market" take={take} />
      <div style={{ padding: M ? '0 12px 12px' : '0 24px 24px', flexDirection: 'column', display: 'flex', gap: 16 }}>
        {figGrid}
        <DemandChart hist={api?.demand_history || []} M={M} />
        <div style={{ gridTemplateColumns: M ? '1fr' : 'minmax(0,1fr) minmax(0,1fr)', alignItems: 'start', display: 'grid', gap: 16 }}>
          {why}
          {risks}
        </div>
        {details}
        {(mc.summary_text || mc.strategic_insight) && (
          <div style={{ flexDirection: 'column', display: 'flex', gap: 12 }}>
            <Head>Artist market context</Head>
            <div style={{ gridTemplateColumns: M || !mc.strategic_insight || !mc.summary_text ? '1fr' : '1fr 1fr', display: 'grid', gap: 12 }}>
              {mc.summary_text && (
                <div style={{ padding: M ? 12 : '16px 20px', backgroundColor: C.card }} className="bs">
                  <Html h={mc.summary_text} />
                </div>
              )}
              {mc.strategic_insight && (
                <div style={{ padding: M ? 12 : '16px 20px', backgroundColor: C.card }} className="bs">
                  <Html h={mc.strategic_insight} />
                </div>
              )}
            </div>
          </div>
        )}
        {insights.length > 0 && (
          <div style={{ flexDirection: 'column', display: 'flex', gap: 10 }}>
            <Head>Key market insights</Head>
            {insights.map((x, i) => (
              <div style={{ padding: M ? '10px 12px' : '12px 16px', backgroundColor: C.card, alignItems: 'center', display: 'flex', gap: 10 }} className="bs" key={i}>
                <i style={{ borderRadius: '50%', background: C.ts, margin: '0 4px', flex: 'none', height: 7, width: 7 }} />
                <p style={{ margin: 0 }}>
                  <span style={{ fontWeight: 700, fontSize: 14 }}>{x.title}: </span>
                  <span style={{ fontSize: 14, color: C.ts }}>{x.description}</span>
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
      <InstitutionalResearch ir={mi.institutionalResearch} />
    </SectionBox>
  );
};
