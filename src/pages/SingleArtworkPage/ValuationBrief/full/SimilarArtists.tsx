/**
 * 8. Similar artists' works: works by other artists that look like this one, priced near its estimate.
 * Figures (count, artists, median price, auction sales), source and artist filters, the price-by-year
 * map and the cards 12 at a time, all following the filters.
 */
import { ReactNode, useState } from 'react';

import type { SimilarSummary } from '../adapters';

import { SectionHeader, SectionBox, Icon } from './shared';
import { PriceScatter } from './PriceScatter';
import { ArtworkCard } from './ArtworkCard';
import { fmtN, useM, A, C } from './util';
import { median } from '../format';
import { rkA } from '../ramp';

const SRC: Record<string, string> = { marketplace: 'Marketplace listings', auction: 'Auction sales' };
const STEP = 6;
const ARTISTS_SHOWN = 8;
const srcOf = (w: any) => (String(w.status || '').toLowerCase().includes('sold') ? 'auction' : 'marketplace');
const short = (n: number) => (n >= 1e6 ? `$${(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `$${Math.round(n / 1e3)}K` : `$${Math.round(n)}`);

export const SimilarArtists = ({ summary, take, d }: { summary: null | SimilarSummary; take?: string; d: any }) => {
  const M = useM();
  const [F, setF] = useState<Record<string, string>>({});
  const [shownN, setShownN] = useState(STEP);
  const [allArtists, setAllArtists] = useState(false);
  const sx = d.similarArtistArtworks || {};
  const pe = d.priceEstimate || {};
  const seen = new Set<string>();
  const all: any[] = [...(sx.comparable_works || []), ...(sx.artworks || [])]
    .filter((w) => {
      const key = `${w.title}|${w.artist_name}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, 100)
    .sort((a, b) => (b.match_percentage || 0) - (a.match_percentage || 0));
  if (!all.length) return null;
  const pass = (w: any, skip?: string) => Object.entries(F).every(([dim, v]) => dim === skip || (dim === 'artist' ? w.artist_name === v : srcOf(w) === v));
  const list = all.filter((w) => pass(w));
  const prices = all.map((w) => Number(w.price)).filter((v) => v > 0);
  const nAuc = all.filter((w) => srcOf(w) === 'auction').length;
  const yrs = all.filter((w) => w.sale_date).map((w) => Number(String(w.sale_date).slice(0, 4)));
  const artists = [...new Set(all.map((w) => w.artist_name))];
  const perArtist: Record<string, number> = {};
  all.forEach((w) => (perArtist[w.artist_name] = (perArtist[w.artist_name] || 0) + 1));
  const [topArtist, topN] = Object.entries(perArtist).sort((x, y) => y[1] - x[1])[0];
  const listings = summary?.listings ?? all.length - nAuc;

  const big: React.CSSProperties = { fontVariantNumeric: 'tabular-nums', fontFamily: 'var(--display)', fontSize: M ? 24 : 32, fontWeight: 700, lineHeight: 1.1, color: C.tp, margin: 0 };
  const fig = (v: ReactNode, l: string, dt: string) => (
    <div style={{ justifyContent: 'center', flexDirection: 'column', display: 'flex', minWidth: 0, gap: 2 }}>
      <p style={big}>{v}</p>
      <p style={{ fontWeight: 500, fontSize: 13, color: C.tp, margin: 0 }}>{l}</p>
      <p style={{ fontSize: 12, color: C.ts, margin: 0 }}>{dt}</p>
    </div>
  );
  const figs = [
    fig(
      <>
        <span style={{ fontSize: M ? 13 : 16, fontWeight: 600, marginRight: 4, color: C.ts }}>Top</span>
        {summary?.works ?? all.length}
      </>,
      'comparable works',
      'by other artists',
    ),
    fig(summary?.artists ?? artists.length, 'artists', topN > 1 ? `most works: ${topArtist} (${topN})` : 'one work each'),
    fig(short(summary?.median_usd ?? median(prices) ?? 0), 'median price', prices.length ? `${short(Math.min(...prices))} – ${short(Math.max(...prices))}` : ''),
    fig(
      `${summary?.auction ?? nAuc}`,
      'auction sales',
      `plus ${listings} marketplace ${listings === 1 ? 'listing' : 'listings'}${yrs.length ? ` · sold ${Math.min(...yrs)}–${Math.max(...yrs)}` : ''}`,
    ),
  ];

  const cnt = (dim: string, v: string) => all.filter((w) => pass(w, dim) && (dim === 'artist' ? w.artist_name === v : srcOf(w) === v)).length;
  const on = (dim: string, v: string) => F[dim] === v;
  const toggle = (dim: string, v: string) => {
    setF((prev) => {
      const next = { ...prev };
      if (next[dim] === v) delete next[dim];
      else next[dim] = v;
      return next;
    });
    setShownN(STEP);
  };
  const srcKeys = Object.keys(SRC)
    .filter((s) => all.some((w) => srcOf(w) === s))
    .sort((a, b) => all.filter((w) => srcOf(w) === b).length - all.filter((w) => srcOf(w) === a).length);
  const srcCol = (s: string) => rkA(srcKeys.indexOf(s), srcKeys.length);
  const chip = (dim: string, v: string, label: string, col?: string) => {
    const n = cnt(dim, v);
    const sel = on(dim, v);
    const faded = (F[dim] && !sel) || !n;
    return (
      <div
        style={{ backgroundColor: sel ? A(C.secondary, '20') : 'transparent', transition: 'opacity .2s', opacity: faded ? 0.4 : 1, display: 'inline-flex', alignItems: 'center', padding: '3px 8px', cursor: 'pointer', borderRadius: 6, fontSize: 12, gap: 6 }}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), toggle(dim, v))}
        onClick={() => toggle(dim, v)}
        key={`${dim}:${v}`}
        aria-pressed={sel}
        role="button"
        tabIndex={0}
      >
        {col && <span style={{ borderRadius: '50%', background: col, flex: 'none', height: 8, width: 8 }} />}
        <span style={{ fontWeight: sel ? 600 : 400, color: sel ? C.tp : C.ts }}>{label}</span>
        <b>{n}</b>
      </div>
    );
  };
  const byArtist = artists.map((a) => [a, perArtist[a]] as [string, number]).sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0]));
  const moreA = byArtist.length - ARTISTS_SHOWN;
  const artShown = allArtists ? byArtist : byArtist.slice(0, ARTISTS_SHOWN);
  if (F.artist && !artShown.some(([a]) => a === F.artist)) artShown.push(byArtist.find(([a]) => a === F.artist) as [string, number]);
  const srcTotal = Math.max(1, srcKeys.reduce((t, s) => t + cnt('source', s), 0));
  const active = Object.entries(F);
  const n = Math.min(Math.max(shownN, STEP), list.length);
  const left = list.length - n;
  const pad = M ? '0 12px 12px' : '0 24px 12px';
  const pts = list.map((a) => ({ x: a.year ? Number(a.year) : NaN, y: Number(a.price), a }));
  const noYear = pts.filter((p) => Number.isNaN(p.x)).length;

  return (
    <SectionBox>
      <SectionHeader info={`Chosen for being near this work's estimate (${pe.estimated_value}), within 3× above or below it, then by look and size. They show what comparable works by similar artists sell for; they are not a check on the estimate.`} desc="Works by other artists that look like this one, priced near its estimate" title="Works by similar artists" take={take} />
      <div style={{ padding: pad }}>
        <div style={{ gridTemplateColumns: M ? '1fr 1fr' : 'repeat(4,minmax(0,1fr))', padding: M ? 12 : '20px 24px', backgroundColor: C.card, rowGap: M ? 16 : 0, display: 'grid' }} className="bs">
          {figs.map((c, i) => (
            <div style={M ? { borderLeft: i % 2 ? `1px solid ${C.border}` : 'none', paddingLeft: i % 2 ? 16 : 0 } : { borderLeft: i ? `1px solid ${C.border}` : 'none', paddingLeft: i ? 28 : 0, padding: '0 24px' }} key={i}>
              {c}
            </div>
          ))}
        </div>
      </div>
      <div style={{ padding: pad }}>
        <div style={{ gridTemplateColumns: M ? '1fr' : 'minmax(0,1fr) minmax(0,2fr)', padding: M ? 12 : '16px 24px', backgroundColor: C.card, gap: M ? 16 : 0, display: 'grid' }} className="bs">
          <div style={{ flexDirection: 'column', display: 'flex', minWidth: 0, ...(M ? {} : { paddingRight: 24 }) }}>
            <p style={{ fontWeight: 600, marginBottom: 8, fontSize: 12, marginTop: 0 }}>Source</p>
            <div style={{ backgroundColor: C.border, overflow: 'hidden', borderRadius: 5, display: 'flex', height: 10, gap: 2 }}>
              {srcKeys.map((s) => (
                <div
                  style={{ width: `${(cnt('source', s) / srcTotal) * 100}%`, opacity: F.source && !on('source', s) ? 0.4 : 1, background: srcCol(s), cursor: 'pointer', minWidth: 4 }}
                  onKeyDown={(e) => e.key === 'Enter' && toggle('source', s)}
                  title={`${SRC[s]}: ${cnt('source', s)} · click to filter`}
                  onClick={() => toggle('source', s)}
                  role="button"
                  tabIndex={0}
                  key={s}
                />
              ))}
            </div>
            <div style={{ flexWrap: 'wrap', display: 'flex', gap: '4px 6px', marginTop: 10 }}>{srcKeys.map((s) => chip('source', s, SRC[s], srcCol(s)))}</div>
          </div>
          <div style={{ flexDirection: 'column', display: 'flex', minWidth: 0, ...(M ? { borderTop: `1px solid ${C.border}`, paddingTop: 12 } : { borderLeft: `1px solid ${C.border}`, paddingLeft: 28 }) }}>
            <p style={{ fontWeight: 600, marginBottom: 8, fontSize: 12, marginTop: 0 }}>Artist</p>
            <div style={{ flexWrap: 'wrap', display: 'flex', gap: '4px 6px' }}>
              {artShown.map(([a]) => chip('artist', a, a))}
              {moreA > 0 && (
                <div
                  style={{ color: 'var(--act)', padding: '3px 8px', cursor: 'pointer', fontSize: 12 }}
                  onKeyDown={(e) => e.key === 'Enter' && setAllArtists(!allArtists)}
                  onClick={() => setAllArtists(!allArtists)}
                  role="button"
                  tabIndex={0}
                >
                  {allArtists ? 'Show fewer' : `+${moreA} more`}
                </div>
              )}
            </div>
          </div>
        </div>
        {active.length > 0 && (
          <div style={{ alignItems: 'center', flexWrap: 'wrap', display: 'flex', marginTop: 10, gap: 8 }}>
            <p style={{ fontSize: 13, color: C.ts, margin: 0 }}>
              Showing <b style={{ color: C.tp }}>{list.length}</b> of {all.length}
            </p>
            {active.map(([dim, v]) => (
              <span
                style={{ backgroundColor: A('var(--act)', '20'), padding: '2px 10px', color: 'var(--act)', cursor: 'pointer', fontWeight: 600, borderRadius: 6, fontSize: 12 }}
                onKeyDown={(e) => e.key === 'Enter' && toggle(dim, v)}
                onClick={() => toggle(dim, v)}
                title="Remove this filter"
                role="button"
                tabIndex={0}
                key={dim}
              >
                {dim === 'source' ? SRC[v] : v} ✕
              </span>
            ))}
            <span style={{ textDecoration: 'underline', cursor: 'pointer', fontSize: 12, color: C.ts }} onKeyDown={(e) => e.key === 'Enter' && setF({})} onClick={() => setF({})} role="button" tabIndex={0}>
              Clear all
            </span>
          </div>
        )}
      </div>
      <div style={{ padding: pad }}>
        <div style={{ padding: M ? '12px 8px' : '18px 20px 14px 4px', backgroundColor: C.card, flexDirection: 'column', gap: M ? 8 : 14, display: 'flex' }} className="bs">
          <div style={{ justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', paddingLeft: 16, display: 'flex', gap: 8 }}>
            <div style={{ flexDirection: 'column', display: 'flex', gap: 2 }}>
              <p style={{ fontSize: M ? 16 : 18, fontWeight: 600, color: C.tp, margin: 0 }}>Price Distribution Map</p>
              <p style={{ fontSize: 12, color: C.ts, margin: 0 }}>Price against the year each work was made{noYear ? ` · ${noYear} without a year left out` : ''}</p>
            </div>
            <div style={{ flexWrap: 'wrap', display: 'flex', gap: 14 }}>
              {srcKeys.map((s) => (
                <span style={{ display: 'inline-flex', alignItems: 'center', color: 'var(--ts)', fontSize: 12, gap: 6 }} key={s}>
                  <span style={{ background: srcCol(s), borderRadius: '50%', height: 9, width: 9 }} />
                  {SRC[s]}
                </span>
              ))}
            </div>
          </div>
          <PriceScatter sold={(a) => srcOf(a) === 'auction'} color={(a) => srcCol(srcOf(a))} points={pts} />
        </div>
      </div>
      <div style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', padding: M ? '0 12px 12px' : '0 24px 16px', columnGap: M ? 12 : 16, rowGap: M ? 12 : 16, gridAutoRows: '1fr', display: 'grid', width: '100%' }}>
        {list.slice(0, n).map((a, i) => {
          const auc = srcOf(a) === 'auction';
          return (
            <ArtworkCard
              byline={`by ${a.artist_name}${a.year ? ` · ${a.year}` : ''}`}
              priceLabel={auc ? 'Sale price' : 'Asking price'}
              badge={auc ? 'Sold at auction' : 'For sale'}
              key={`${a.title}-${a.artist_name}-${i}`}
              badgeColor={srcCol(srcOf(a))}
              price={`$${fmtN(a.price)}`}
              match={a.match_percentage}
              height={230}
              w={a}
            />
          );
        })}
      </div>
      {!list.length && (
        <div style={{ padding: pad }}>
          <p style={{ fontSize: 14, color: C.ts, margin: 0 }}>No works match these filters.</p>
        </div>
      )}
      {list.length > STEP && (
        <div style={{ padding: M ? '0 12px 12px' : '0 24px 16px', flexDirection: 'column', alignItems: 'center', display: 'flex', gap: 6 }}>
          <p style={{ fontSize: 12, color: C.ts, margin: 0 }}>
            Showing {n} of {list.length}
          </p>
          <button
            style={{ justifyContent: 'center', backgroundColor: C.card, alignItems: 'center', cursor: 'pointer', font: 'inherit', display: 'flex', borderRadius: 4, width: '100%', border: 0, gap: 8 }}
            onClick={() => setShownN(left > 0 ? n + STEP : STEP)}
            className="bs"
            type="button"
          >
            <span style={{ color: 'var(--act)', marginBottom: 12, marginTop: 12, fontSize: 14 }}>{left > 0 ? `Show ${Math.min(STEP, left)} more` : 'Show less'}</span>
            <Icon name={left > 0 ? 'caretDown' : 'caretUp'} color="var(--act)" size={18} />
          </button>
        </div>
      )}
    </SectionBox>
  );
};
