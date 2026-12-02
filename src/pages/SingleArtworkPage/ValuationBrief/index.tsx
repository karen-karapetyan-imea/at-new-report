/** The artwork overview and valuation report, with a summary of the first three questions. */
import { ReactNode, Fragment, useState, useMemo } from 'react';
import { CheckCircleIcon, InfoIcon, WarningCircleIcon } from '@phosphor-icons/react';

import { pronounOf, capFirst, median, usd, num, k } from './format';
import { type NeutralSignal, toBriefData, type Signal, type SignalGroup, imageOf } from './adapters';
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

type Question = { neu: NeutralSignal[]; group: SignalGroup; neg: Signal[]; pos: Signal[]; title: string; label: string; id: string };
type Evidence = { detail?: ReactNode; label?: ReactNode; money?: boolean; big: ReactNode };

const QUESTIONS: Omit<Question, 'neg' | 'neu' | 'pos'>[] = [
  { title: 'Is the artist established?', label: 'Artist', group: 'artist', id: 'standing' },
  { title: 'Is the price level right?', label: 'Artwork', group: 'artwork', id: 'level' },
  { title: 'Is the market healthy?', label: 'Market', group: 'market', id: 'market' },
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

/** "Claim: detail." -> head and sub. */
const splitClaim = (t: string) => {
  const i = t.indexOf(': ');
  return i > 0 ? { sub: capFirst(t.slice(i + 2)), head: t.slice(0, i) } : { head: t.replace(/\.$/, ''), sub: '' };
};

const Row = ({ topic, head, sub, ev }: { topic?: string; ev: Evidence; head: string; sub?: string }) => (
  <div className="ev-row">
    <div className="er-claim">
      {topic && <span className="er-topic">{topic}</span>}
      <p className="er-head">{head}</p>
      {sub && <p className="er-sub">{sub}</p>}
    </div>
    {((ev.big != null && ev.big !== '') || ev.label) && (
      <div className={`er-fig${ev.money ? ' money' : ''}`}>
        {ev.big != null && ev.big !== '' && <b>{ev.big}</b>}
        {ev.label && <span>{ev.label}</span>}
      </div>
    )}
    {ev.detail && <div className="er-detail">{ev.detail}</div>}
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
  const api = d.artistPerformanceIndex || {};
  const sa = d.similarArtworksSameArtist || {};
  const sx = d.similarArtistArtworks || {};
  const { positive: pos, neutral: neu, risks: neg } = data.signals;

  // The signals use the same categories as the full valuation.
  const qs: Question[] = QUESTIONS.map((q) => ({
    ...q,
    neu: neu.filter((s) => NEUTRAL_GROUP[s.topic] === q.group),
    neg: neg.filter((s) => s.group === q.group),
    pos: pos.filter((s) => s.group === q.group),
  }));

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

  const sigRow = (s: Signal, index: number) => {
    const h = splitClaim(s.text);
    const ev = (EVIDENCE[s.topic] || (() => ({ big: s.figure || '' })))(s);
    return <Row key={`${s.topic}-${index}`} topic={s.topic} head={h.head} sub={h.sub} ev={ev} />;
  };

  const signalGroups = (q: Question) => (
    <>
      {q.pos.length > 0 && (
        <div className="signal-group signal-positive">
          <h4><CheckCircleIcon aria-hidden="true" size={17} /> Positive signals <span>{q.pos.length}</span></h4>
          {q.pos.map(sigRow)}
        </div>
      )}
      {q.neg.length > 0 && (
        <div className="signal-group signal-risk">
          <h4><WarningCircleIcon aria-hidden="true" size={17} /> Potential risks <span>{q.neg.length}</span></h4>
          {q.neg.map(sigRow)}
        </div>
      )}
      {!q.pos.length && !q.neg.length && <p className="signal-empty">No signals recorded for this section.</p>}
    </>
  );

  const groupFor = (id: string) => ({ standing: 'artist', market: 'market', level: 'level' })[id];
  const Foot = ({ label, id }: { label: string; id: string }) => (
    <div className="ev-foot">
      <div className="apx-links">
        <a onClick={(e) => goTo(e, `g-${groupFor(id)}`)} href={`#g-${groupFor(id)}`}>
          The full evidence · {label} ↑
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

  const galleries: any[] = reps.length ? reps : data.marketChannels.galleries || [];
  const cards: Record<string, (q: Question) => ReactNode> = {
    level: (q) => (
      <>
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
        <div className="ev-context">
          {mi.ami != null && (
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
            />
          )}
          {![...q.pos, ...q.neg].some((x) => x.topic === 'Market activity') && api.sales_velocity ? (
            <Row
              ev={{
                detail:
                  api.liquidity_pct != null ? `Sells more often than ${Math.min(99, Math.round(api.liquidity_pct))}% of artists` : '',
                label: 'auction sales a year',
                big: api.sales_velocity,
              }}
              head="Liquidity"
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
        {galleries.length > 0 && (
          <div className="ev-context">
            <Row
              ev={{
                label: reps.length
                  ? `galler${galleries.length === 1 ? 'y represents' : 'ies represent'} ${PR.o}`
                  : `galler${galleries.length === 1 ? 'y shows' : 'ies show'} ${PR.p} work`,
                detail: nameList(galleries.map((g: any) => g.name)),
                big: galleries.length,
              }}
              head={reps.length ? 'Gallery representation' : 'Galleries'}
            />
          </div>
        )}
        {also(q)}
        <Foot label="Overview, Exhibitions, Press, Market channels, Social" id="standing" />
      </>
    ),
  };

  const pending = pos.length + neg.length;

  const title = art?.title || d.inputTitle || 'Untitled';
  const image = art?.s3Url || '';
  const { description, reasoning } = d.artworkDescription || {};
  const hasDescription = Boolean(description || reasoning);
  function goTo(e: React.MouseEvent, id: string) {
    if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }

  const summary = (
    <section aria-labelledby="vb-summary-title" className="valuation-summary" id="vb-top">
      <header className="grp-h">
        <h2 id="vb-summary-title">Valuation summary</h2>
        <p className="summary-findings">
          {pending} {pending === 1 ? 'signal' : 'signals'} · {pos.length} positive, {neg.length} {neg.length === 1 ? 'risk' : 'risks'}
        </p>
      </header>
      <div className="summary-questions">
        {qs.map((q) => (
          <section aria-labelledby={`${q.id}-h`} className="q" key={q.id} id={q.id}>
            <header className="q-head">
              <h3 id={`${q.id}-h`}>{q.label}</h3>
              <p>{q.title}</p>
            </header>
            {signalGroups(q)}
            {cards[q.id](q)}
          </section>
        ))}
      </div>
      <div className="signal-note">
        <InfoIcon aria-hidden="true" size={19} />
        <div>
          <h3>Valuation assumptions</h3>
          <p>The valuation assumes the artwork is authentic and free of material title or provenance issues. ArtyTraders Verification Services can assess authenticity, provenance, and ownership separately.</p>
        </div>
      </div>
    </section>
  );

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
      <FullReport summary={summary} possessive={PR.p} image={image} data={data} d={d} />
    </div>
  );
};
