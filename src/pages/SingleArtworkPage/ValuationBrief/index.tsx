/**
 * The valuation brief: the summary half of the redesigned valuation page (ported from the report
 * page, 2026-11-27). A dark column holds the verdict (work, price, range against the artist's sales,
 * the signals bar, confidence, the questions); beside it four questions, each opening with its
 * findings as rows (claim, figure, the names behind it), then the evidence. Styles: vb.css, scoped to .vb.
 */
import { ReactNode, Fragment, useState, useMemo } from 'react';

import { smoothBand, smoothLine, niceTicks, pronounOf, capFirst, median, usd, num, k } from './format';
import { type NeutralSignal, toBriefData, type Signal, imageOf } from './adapters';
import { type CropBox, CropImg } from './full/CropImg';
import { WorkSection } from './full/WorkSection';
import { FullReport } from './full';
import { ArtworkDescription } from './ArtworkDescription';
import { ReportSectionNav } from './ReportSectionNav';
import { LiveTracking } from '../LiveTracking';
import { PriceSection } from '../PriceSection';
import { getReportFont, ReportTypography } from './ReportTypography';
import './vb.css';

import { useSingleArtworkContext } from '/src/Contexts/SingleArtworkContext';
import { useThemeContext } from '/src/Contexts/ThemeContext';

type Kind = '' | 'against' | 'for';
type Question = { neu: NeutralSignal[]; group: null | string; neg: Signal[]; pos: Signal[]; title: string; id: string };
type Evidence = { detail?: ReactNode; label?: ReactNode; money?: boolean; big: ReactNode };

const QUESTIONS: Omit<Question, 'neg' | 'neu' | 'pos'>[] = [
  { title: 'Is the artist established?', group: 'artist', id: 'standing' },
  { title: 'Is the price level right?', group: 'price', id: 'level' },
  { title: 'Is the market healthy?', group: 'market', id: 'market' },
  { title: 'What happens next?', group: null, id: 'next' },
];
const NEUTRAL_GROUP: Record<string, string> = { 'Market activity': 'market', 'Recent press': 'artist' };

const Sep = () => (
  <span className="er-sep" aria-hidden="true">
    {' · '}
  </span>
);

/** Items joined by the row separator. */
const joined = (items: ReactNode[]) =>
  items.map((x, i) => (
    <Fragment key={i}>
      {i > 0 && <Sep />}
      {x}
    </Fragment>
  ));

/** At most `n` names as plain text, then "+N more": the full sections carry the links. */
const nameList = (names: string[], n = 3) => {
  const u = [...new Set(names.filter(Boolean))];
  return joined([...u.slice(0, n), ...(u.length > n ? [<span className="er-more" key="more">+{u.length - n} more</span>] : [])]);
};

const finding = (q: Question) => {
  if (!q.group) return { t: 'Outlook, not a signal', c: 'f-even' };
  const p = q.pos.length;
  const n = q.neg.length;
  if (n && p) return { t: `${p} positive · ${n} negative`, c: 'f-mixed' };
  if (n) return { t: `${n} negative`, c: 'f-against' };
  if (p) return { t: `${p} positive`, c: 'f-for' };
  return { t: 'Nothing stands out', c: 'f-even' };
};

/** "Claim: detail." -> head and sub. */
const splitClaim = (t: string) => {
  const i = t.indexOf(': ');
  return i > 0 ? { sub: capFirst(t.slice(i + 2)), head: t.slice(0, i) } : { head: t.replace(/\.$/, ''), sub: '' };
};

const Row = ({ topic, head, kind, sub, ev }: { topic?: string; ev: Evidence; head: string; sub?: string; kind: Kind; }) => (
  <div className={`ev-row${kind ? ` r-${kind}` : ''}`}>
    <div className="er-claim">
      {kind && <span className="vh">{kind === 'for' ? 'Positive signal: ' : 'Negative signal: '}</span>}
      {topic && <span className="er-topic">{topic}</span>}
      <p className="er-head">{head}</p>
      {sub && <p className="er-sub">{sub}</p>}
    </div>
    <div className={`er-fig${ev.money ? ' money' : ''}`}>
      <b>{ev.big}</b>
      {ev.label && <span>{ev.label}</span>}
    </div>
    <div className="er-detail">{ev.detail}</div>
  </div>
);

const Thumb = ({ caption, price, title, crop, src, by }: { crop?: CropBox | null; caption: string; price: string; title: string; src: string; by?: string }) => (
  <figure className="thumb">
    <CropImg style={{ background: 'var(--rule)', aspectRatio: '1', borderRadius: 3, height: 'auto' }} alt={by ? `${title} by ${by}` : title} loading="lazy" crop={crop} fit="cover" src={src} />
    <figcaption>
      <b>{price}</b>
      <span className="t">{by || title}</span>
      <span className="s">{caption}</span>
    </figcaption>
  </figure>
);

type Tracking = { isActive: boolean; id: string } | null;

export const ValuationBrief = ({ tracking }: { tracking?: Tracking }) => {
  const [reportFont, setReportFont] = useState(getReportFont);
  const { singleArtworkValuationData: d, singleArtworkData: art } = useSingleArtworkContext();
  const { colorMode } = useThemeContext();
  const data = useMemo(() => (d ? toBriefData(d) : null), [d]);

  if (!d || !data) return null;

  const PR = pronounOf(data.pronoun);
  const pe = d.priceEstimate || {};
  const mi = d.marketIntelligence || {};
  const mc = mi.artistMarketContext || {};
  const api = d.artistPerformanceIndex || {};
  const sa = d.similarArtworksSameArtist || {};
  const sx = d.similarArtistArtworks || {};
  const { positive: pos, neutral: neu, risks: neg } = data.signals;

  // the artist's sales: auction results, then the listed works among the comparables (listings count as sales)
  const sales: { d: string; h: string; t: string; p: number }[] = ((sa.auctionResults?.auction_results as any[]) || [])
    .map((r) => ({ p: Number(r.sold_price), h: r.auction_house, d: r.date_sold, t: r.title }))
    .filter((r) => r.p > 0)
    .sort((a, b) => String(b.d).localeCompare(String(a.d)))
    .slice(0, 24);
  const nAuc = sales.length;
  const seen = new Set(sales.map((s) => String(s.t || '').toLowerCase()));
  [...((sa.comparables as any[]) || []), ...((sa.marketplace_comparables as any[]) || [])].forEach((w) => {
    if (w.source !== 'Marketplace' && w.source !== 'Gallery') return;
    const title = String(w.title || '').toLowerCase();
    const price = Number(String(w.price || '').replace(/[^0-9.]/g, ''));
    if (!price || seen.has(title)) return;
    seen.add(title);
    sales.push({ d: `listed${w.crawl_date ? ` ${String(w.crawl_date).slice(0, 4)}` : ''}`, h: w.source_name || 'marketplace', t: w.title, p: price });
  });
  const nMkt = sales.length - nAuc;

  // the questions and the signals under each (Standing is argued with the artist)
  const qs: Question[] = QUESTIONS.map((q) => ({
    ...q,
    neu: neu.filter((s) => NEUTRAL_GROUP[s.topic] === q.group),
    neg: neg.filter((s) => s.group === q.group),
    pos: pos.filter((s) => s.group === q.group),
  }));
  (['pos', 'neg'] as const).forEach((side) => {
    const i = qs[2][side].findIndex((s) => s.topic === 'Standing');
    if (i >= 0) qs[0][side].unshift(...qs[2][side].splice(i, 1));
  });

  // the evidence behind each kind of finding
  const ex = d.exhibitions || { summary: { byPrestige: {} }, exhibitionsCount: 0, items: [] };
  const es = ex.summary || { byPrestige: {} };
  const major: any[] = (ex.items || []).filter((e: any) => e.prestige === 'major');
  const museums: any[] = (data.marketChannels.museums || []).filter((m: any) => m.role === 'collection');
  const reps: any[] = (data.marketChannels.galleries || []).filter((g: any) => g.role === 'represents');
  const arts = data.articles;
  const rec = arts.filter((a) => a.source_type === 'recognised_press');
  const outlets = [...new Map(rec.map((a) => [a.outlet, { name: a.outlet, url: a.url }])).values()];
  const comps: any[] = ((sa.comparables as any[]) || []).filter((c) => imageOf(c)).slice(0, 3);
  const others: any[] = ((sx.artworks as any[]) || []).filter((w) => imageOf(w)).slice(0, 3);
  const top12 = ((sa.comparables as any[]) || [])
    .slice(0, 12)
    .map((c) => num(c.price))
    .filter((v): v is number => !!v);
  const sm = data.similarSummary;
  const share = Math.round((mi.price_share_of_sales || 0) * 100);
  const drop = Math.round(-(mi.price_from_peak || 0) * 100);
  const shortTitle = (t: string) => String(t).replace(/\s+at\s+(the\s+)?.*$/i, '');
  const majorNotable = (es.byPrestige?.major || 0) + (es.byPrestige?.notable || 0);

  const EVIDENCE: Record<string, (s: Signal) => Evidence> = {
    'Market activity': () => {
      if (api.sales_velocity)
        return {
          detail:
            api.liquidity_pct != null ? `Sells more often than ${Math.min(99, Math.round(api.liquidity_pct))}% of artists` : '',
          label: 'auction sales a year, last 3 years',
          big: Math.round(api.sales_velocity),
        };
      if (api.marketplace_sales)
        return {
          detail: `none at auction · on ${api.marketplace_count || ''} online marketplaces`,
          big: api.marketplace_sales,
          label: 'marketplace sales',
        };
      return {
        detail: api.marketplace_total_listings
          ? `${api.marketplace_total_listings} works listed on ${api.marketplace_count || ''} online marketplaces`
          : '',
        label: 'auction sales on record',
        big: 0,
      };
    },
    Exhibitions: () => {
      const venues = [...new Set(major.map((e) => e.venue).filter(Boolean))] as string[];
      const detail =
        major.length > 2
          ? nameList(venues)
          : nameList(
              major.map((e) => {
                const t = shortTitle(e.title);
                const when = e.date && !t.includes(String(e.date).slice(0, 4)) ? `, ${e.date}` : '';
                return `${t}${when}${e.venue ? ` · ${e.venue}` : ''}`;
              }),
              2,
            );
      return { label: `of ${ex.exhibitionsCount} shows major or notable`, big: majorNotable, detail };
    },
    Standing: () =>
      api.record_sale_usd
        ? {
            detail: <i>{api.record_sale_title}</i>,
            big: k(api.record_sale_usd),
            label: 'record sale',
          }
        : {
            big: (
              <>
                {mi.ami}
                <small>/100</small>
              </>
            ),
            detail: mi.ami_label || '',
            label: 'art market index',
          },
    'Price precedent': () => ({
      detail: (
        <>
          {PR.P} 12 closest works: <b className="m">{k(median(top12))}</b> median
          <Sep />
          similar artists: <b className="m">{k(sm?.median_usd)}</b> median
        </>
      ),
      label: `of ${PR.p} ${mi.price_share_sales} ${pe.model?.medium_category || 'painting'} sales in 5 years sold for less`,
      big: `${share}%`,
    }),
    Press: () => ({
      big: (
        <>
          {rec.length}
          <small>/{arts.length}</small>
        </>
      ),
      detail: nameList(outlets.map((o) => o.name)),
      label: 'pieces from recognised outlets',
    }),
    'Price trend': (s) => {
      const m = String(s.figure || '').match(/\d+(\.\d+)?/);
      return { label: `below the ${mi.price_peak_year} peak`, big: `−${m ? m[0] : drop}%` };
    },
    Museums: () => ({ label: `museum collection${museums.length === 1 ? '' : 's'}`, detail: nameList(museums.map((x) => x.name)), big: museums.length }),
    Volatility: () => ({ label: 'price spread, last 3 years, size-adjusted', big: api.volatility_label }),
  };

  const sigRow = (s: Signal, kind: Kind) => {
    const h = splitClaim(s.text);
    const ev = (EVIDENCE[s.topic] || (() => ({ big: s.figure || '' })))(s);
    return <Row key={`${kind}-${s.topic}-${s.text}`} topic={s.topic} head={h.head} kind={kind} sub={h.sub} ev={ev} />;
  };

  const groupFor = (id: string) => ({ standing: 'artist', market: 'market', level: 'level', next: 'next' })[id];
  const Foot = ({ label, id }: { label: string; id: string }) => (
    <div className="ev-foot">
      <div className="apx-links">
        <a onClick={(e) => goTo(e, `g-${groupFor(id)}`)} href={`#g-${groupFor(id)}`}>
          The full evidence · {label} ↓
        </a>
      </div>
    </div>
  );

  const also = (q: Question) =>
    q.neu.length ? (
      <p className="er-also">
        Also checked: {q.neu.map((s) => `${s.topic.toLowerCase()}, ${String(s.reading).toLowerCase()}`).join('; ')}. Nothing
        that moves the price.
      </p>
    ) : null;

  // demand against the market, by year
  const dh: { label: string; value: number }[] = api.demand_history || [];
  const CW = 640;
  const CH = 190;
  const L = 44;
  const B = 26;
  const T = 10;
  const vmax = Math.max(...dh.map((h) => Math.abs(h.value)), 10);
  const yy = (v: number) => T + ((vmax - v) * (CH - T - B)) / (2 * vmax);
  const bw = dh.length ? (CW - L) / dh.length : 0;
  const demandChart = dh.length ? (
    <div className="ev-extra">
      <p className="ev-title">
        Demand against the market, by year: how {PR.p} lots sold against their estimates, compared with the market&apos;s usual
        result
      </p>
      <div className="chart">
        <svg aria-label={`Demand against the market by year, ${dh[0]?.label}–${dh[dh.length - 1]?.label}`} viewBox={`0 0 ${CW} ${CH}`} role="img">
          <line stroke="var(--muted)" strokeOpacity={0.6} y1={yy(0)} y2={yy(0)} x2={CW} x1={L} />
          {[-50, 50]
            .filter((v) => Math.abs(v) <= vmax)
            .map((v) => (
              <g key={v}>
                <line stroke="var(--rule)" y1={yy(v)} y2={yy(v)} x2={CW} x1={L} />
                <text fill="var(--muted)" textAnchor="end" y={yy(v) + 4} fontSize="11" x={L - 8}>
                  {v > 0 ? '+' : ''}
                  {v}%
                </text>
              </g>
            ))}
          <text fill="var(--muted)" textAnchor="end" y={yy(0) + 4} fontSize="11" x={L - 8}>
            market
          </text>
          {dh.map((h, i) => {
            const w = Math.min(36, bw * 0.5);
            const x0 = L + i * bw + (bw - w) / 2;
            const y0 = yy(0);
            const y1 = yy(h.value);
            return (
              <g key={h.label}>
                <rect fill={h.value >= 0 ? 'var(--for)' : 'var(--against)'} height={Math.max(1, Math.abs(y1 - y0))} y={Math.min(y0, y1)} width={w} rx="1.5" x={x0}>
                  <title>{`${h.label}: ${h.value > 0 ? '+' : ''}${h.value}% against the market`}</title>
                </rect>
                <text textAnchor="middle" fill="var(--muted)" x={x0 + w / 2} fontSize="11" y={CH - 6}>
                  {h.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  ) : null;

  // ten-year outlook
  const cd: any[] = d.pricePrediction?.chartData || [];
  const outlook = (() => {
    if (cd.length < 2) return null;
    const at = (n: number) => cd[Math.min(n, cd.length - 1)];
    const OW = 640;
    const OH = 170;
    const oL = 52;
    const oB = 24;
    const oT = 10;
    const lo = Math.min(...cd.map((r) => r.conservative)) * 0.92;
    const hi = Math.max(...cd.map((r) => r.optimistic)) * 1.05;
    const ox = (i: number) => oL + (i * (OW - oL - 8)) / (cd.length - 1);
    const oy = (v: number) => oT + ((hi - v) * (OH - oT - oB)) / (hi - lo);
    return (
      <div className="evidence">
        <p className="ev-title">Projected over ten years</p>
        <div className="chart">
          <svg aria-label={`Price outlook to ${cd[cd.length - 1].label}`} viewBox={`0 0 ${OW} ${OH}`} role="img">
            {niceTicks(lo, hi, 3).map((v) => (
              <g key={v}>
                <text fill="var(--muted)" textAnchor="end" y={oy(v) + 4} fontSize="11" x={oL - 8}>
                  {k(v)}
                </text>
                <line stroke="var(--rule)" strokeOpacity={0.7} x2={OW - 8} y1={oy(v)} y2={oy(v)} x1={oL} />
              </g>
            ))}
            <path
              d={smoothBand(
                cd.map((r, i) => [ox(i), oy(r.optimistic)] as [number, number]),
                cd.map((r, i) => [ox(i), oy(r.conservative)] as [number, number]),
              )}
              fill="color-mix(in srgb,var(--price) 18%,transparent)"
            />
            <path d={smoothLine(cd.map((r, i) => [ox(i), oy(r.optimal)] as [number, number]))} stroke="var(--price)" strokeLinecap="round" strokeWidth="2.5" fill="none" />
            {cd.map((r, i) =>
              i % 2 === 0 ? (
                <text textAnchor="middle" fill="var(--muted)" key={r.label} fontSize="11" y={OH - 4} x={ox(i)}>
                  {r.label}
                </text>
              ) : null,
            )}
          </svg>
        </div>
        <div style={{ marginTop: 14 }} className="figs">
          {[2, 5, 10].map((n) => (
            <div className="fig money" key={n}>
              <b>{k(at(n).optimal)}</b>
              <span>
                in {n} years · range {k(at(n).conservative)}–{k(at(n).optimistic)}
              </span>
            </div>
          ))}
        </div>
        {d.pricePrediction?.disclaimer && (
          <p style={{ font: '400 14px/1.6 var(--serif)', color: 'var(--muted)', maxWidth: '66ch', margin: 0 }}>{d.pricePrediction.disclaimer}</p>
        )}
      </div>
    );
  })();

  const galleries: any[] = reps.length ? reps : data.marketChannels.galleries || [];
  const cards: Record<string, (q: Question) => ReactNode> = {
    level: (q) => (
      <>
        <div className="ev-rows">
          {q.pos.map((s) => sigRow(s, 'for'))}
          {q.neg.map((s) => sigRow(s, 'against'))}
        </div>
        {(comps.length > 0 || others.length > 0) && (
          <div className="ev-extra">
            <div className="pair">
              {comps.length > 0 && (
                <div className="group">
                  <p className="ev-title">{PR.P} closest works</p>
                  <div className="thumbs3">
                    {comps.map((c) => (
                      <Thumb price={String(c.price)} caption={c.source_name} crop={c.image_crop} key={imageOf(c)} src={imageOf(c)} title={c.title} />
                    ))}
                  </div>
                </div>
              )}
              <div className="group">
                <p className="ev-title">Similar artists</p>
                <div className="thumbs3">
                  {others.map((w) => (
                    <Thumb price={usd(Number(w.price) || 0)} caption={w.source_name || ''} crop={w.image_crop} by={w.artist_name} key={imageOf(w)} src={imageOf(w)} title={w.title} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
        {also(q)}
        <Foot label={`${PR.P} similar works, Similar artists' works`} id="level" />
      </>
    ),
    market: (q) => (
      <>
        <div className="ev-rows">
          {q.pos.map((s) => sigRow(s, 'for'))}
          {q.neg.map((s) => sigRow(s, 'against'))}
          <Row
            ev={{
              detail:
                mi.local_ami != null
                  ? `Home market, ${mi.local_ami_country || ''}: ${mi.local_ami}/100, ${String(mi.local_ami_label || '').toLowerCase()}`
                  : '',
              big: (
                <>
                  {mi.ami}
                  <small>/100</small>
                </>
              ),
              label: mi.ami_label,
            }}
            head="Market index"
            kind=""
          />
          {![...q.pos, ...q.neg].some((x) => x.topic === 'Market activity') && api.sales_velocity ? (
            <Row
              ev={{
                detail:
                  api.liquidity_pct != null ? `Sells more often than ${Math.min(99, Math.round(api.liquidity_pct))}% of artists` : '',
                label: 'auction sales a year',
                big: api.sales_velocity,
              }}
              head="Liquidity"
              kind=""
            />
          ) : null}
        </div>
        {demandChart}
        {also(q)}
        <Foot label="Market" id="market" />
      </>
    ),
    standing: (q) => (
      <>
        <div className="ev-rows">
          {q.pos.map((s) => sigRow(s, 'for'))}
          {q.neg.map((s) => sigRow(s, 'against'))}
          {galleries.length > 0 && (
            <Row
              ev={{
                label: reps.length
                  ? `galler${galleries.length === 1 ? 'y represents' : 'ies represent'} ${PR.o}`
                  : `galler${galleries.length === 1 ? 'y shows' : 'ies show'} ${PR.p} work`,
                detail: nameList(galleries.map((g: any) => g.name)),
                big: galleries.length,
              }}
              head={reps.length ? 'Gallery representation' : 'Galleries'}
              kind=""
            />
          )}
        </div>
        {also(q)}
        <Foot label="Overview, Exhibitions, Press, Market channels, Social" id="standing" />
      </>
    ),
    next: () => outlook,
  };

  const pending = pos.length + neg.length;

  // the verdict column's strip: the estimate and its range against the sales, on a log scale
  const low = Number(pe.low_usd) || 0;
  const high = Number(pe.high_usd) || 0;
  const estimate = Number(pe._estimated_value_raw) || 0;
  const stripLo = Math.min(low || estimate, ...sales.map((s) => s.p)) * 0.8;
  const stripHi = Math.max(high || estimate, ...sales.map((s) => s.p)) * 1.25;
  const W = 320;
  const H = 74;
  const sxp = (v: number) => 8 + ((Math.log(v) - Math.log(stripLo)) / (Math.log(stripHi) - Math.log(stripLo))) * (W - 16);
  const canStrip = stripLo > 0 && stripHi > stripLo && estimate > 0;
  const segs = [...pos.map(() => 'var(--for)'), ...neg.map(() => 'var(--against)'), ...neu.map(() => 'var(--even)')];

  const title = art?.title || d.inputTitle || 'Untitled';
  const image = art?.s3Url || '';
  const { description, reasoning } = d.artworkDescription || {};
  const hasDescription = Boolean(description || reasoning);
  const dims = d.inputDimensions?.width && d.inputDimensions?.height ? `${d.inputDimensions.width} × ${d.inputDimensions.height} cm` : art?.size ? `${art.size}${art.sizeUnit ? ` ${art.sizeUnit}` : ''}` : '';
  const byline = [d.artist, d.inputYear || art?.year, dims].filter(Boolean).join(' · ');

  function goTo(e: React.MouseEvent, id: string) {
    const target = document.getElementById(id) || document.getElementById('full-start');
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }

  return (
    <div data-vb-theme={colorMode === 'light' ? 'light' : 'dark'} data-vb-font={reportFont} className="vb">
      <ReportTypography value={reportFont} onChange={setReportFont} />
      <ReportSectionNav
        hasDescription={hasDescription}
        crop={d.inputImageCrop}
        artist={d.artist}
        image={image}
        title={title}
      />
      <WorkSection title={title} image={image} d={d} />
      <div className="vb-valuation-sections">
        {hasDescription && <ArtworkDescription description={description} reasoning={reasoning} />}
        <PriceSection isUnknownArtist={false} id="vb-price" />
        <div className="vb-tracking" id="vb-tracking">
          <LiveTracking trackingSessionData={tracking ?? null} isUnknownArtist={false} />
        </div>
      </div>
      <div className="wrap" id="vb-top">
        <aside className="verdict">
          <div className="verdict-in">
            <p className="eyebrow">Valuation brief · {new Date().toLocaleDateString('en-GB', { year: 'numeric', day: 'numeric', month: 'long' })}</p>
            <div className="work">
              {image && <CropImg style={{ boxShadow: '0 0 0 1px var(--vl1)', borderRadius: 2, flex: 'none', height: 88, width: 88 }} alt={`${title} by ${d.artist}`} crop={d.inputImageCrop} src={image} fit="cover" />}
              <div>
                <h1>
                  <i>{title}</i>
                </h1>
                <p>{byline}</p>
              </div>
            </div>
            <p className="eyebrow">Estimated market value</p>
            <p className="price">{pe.estimated_value}</p>
            {low > 0 && high > 0 && (
              <p className="range">
                most likely {usd(low)} – {usd(high)}
              </p>
            )}
            {canStrip && (
              <div className="strip">
                <svg aria-label={`The estimate and its range against the artist's ${sales.length} latest sales`} viewBox={`0 0 ${W} ${H}`} role="img">
                  {low > 0 && high > 0 && (
                    <rect fill="color-mix(in srgb,var(--verdict-price) 18%,transparent)" width={sxp(high) - sxp(low)} x={sxp(low)} height="34" rx="17" y="14" />
                  )}
                  {sales.map((s, i) => (
                    <circle fill="var(--verdict-ink)" key={`${s.t}-${i}`} fillOpacity={0.35} cx={sxp(s.p)} cy="31" r="3">
                      <title>{`${s.t} · ${s.h} · ${usd(s.p)} · ${s.d}`}</title>
                    </circle>
                  ))}
                  <circle fill="var(--verdict-price)" cx={sxp(estimate)} cy="31" r="6" />
                  {[1e2, 1e3, 1e4, 1e5, 1e6, 1e7, 1e8]
                    .filter((v) => v > stripLo * 1.15 && v < stripHi / 1.15)
                    .map((v) => (
                      <text fontFamily="DM Mono,monospace" fill="var(--verdict-muted)" textAnchor="middle" fontSize="10" x={sxp(v)} key={v} y="70">
                        {k(v)}
                      </text>
                    ))}
                </svg>
              </div>
            )}
            <p className="strip-note">
              {sales.length
                ? `Among ${PR.p} ${sales.length} latest ${nAuc && nMkt ? 'auction and marketplace sales' : nMkt ? 'marketplace sales' : 'auction sales'} (dots).`
                : 'The estimate and its most likely range; no sales by the artist are on record.'}
            </p>
            <div className="balance">
              <p className="eyebrow">Signals</p>
              <div className="bal-row" aria-hidden="true">
                {segs.map((c, i) => (
                  <span style={{ animationDelay: `${0.3 + i * 0.06}s`, background: c, flex: 1 }} key={i} />
                ))}
              </div>
              <div className="bal-legend">
                <span>
                  <b>{pos.length}</b>positive
                </span>
                <span>
                  <b>{neg.length}</b>negative
                </span>
                {neu.length > 0 && (
                  <span>
                    <b>{neu.length}</b>neutral
                  </span>
                )}
              </div>
            </div>
            <p className="conf">
              {pe.confidence_score != null && (
                <>
                  At confidence <b>{pe.confidence_score}%</b>.{' '}
                </>
              )}
              {mc.career_stage ? `${mc.career_stage} market.` : ''}
            </p>
            <nav aria-label="The four questions">
              <ul className="to-q">
                {qs.map((q, i) => (
                  <li key={q.id}>
                    <a onClick={(e) => goTo(e, q.id)} href={`#${q.id}`}>
                      <span>
                        {i + 1}. {q.title}
                      </span>
                      <span>{finding(q).t}</span>
                    </a>
                  </li>
                ))}
                <li>
                  <a onClick={(e) => goTo(e, 'full-start')} href="#full-start">
                    <span>The full valuation</span>
                    <span>sections ↓</span>
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </aside>
        <main className="argue">
          <header className="lede">
            <p className="eyebrow">Valuation summary</p>
            <h2>
              {pending} signal{pending === 1 ? ' tests' : 's test'} the price: {pos.length} positive, {neg.length} negative.
            </h2>
            <p>Each question opens with what the report found, then shows the evidence.</p>
          </header>
          {qs.map((q, i) => {
            const f = finding(q);
            return (
              <section aria-labelledby={`${q.id}-h`} className="q" key={q.id} id={q.id}>
                <div className="q-head">
                  <span className="q-num">{i + 1}</span>
                  <h3 id={`${q.id}-h`}>{q.title}</h3>
                  <span className={`finding ${f.c}`}>{f.t}</span>
                </div>
                {cards[q.id](q)}
              </section>
            );
          })}
        </main>
      </div>
      <FullReport possessive={PR.p} image={image} data={data} d={d} />
    </div>
  );
};
