/**
 * 8. Similar artists' works: works by other artists that look like this one, priced near its estimate.
 * Summary figures, source and artist filters, the price-by-year map and the artwork cards.
 */
import { ReactNode, useState } from 'react';

import type { SimilarSummary } from '../adapters';

import { SectionHeader, SectionBox, Icon } from './shared';
import { sourceOf, SOURCES, type Source } from './artworkSources';
import { useArtworkAcquisition } from './useArtworkAcquisition';
import { PriceScatter } from './PriceScatter';
import { ArtworkCard } from './ArtworkCard';
import { fmtN, useM, A, C } from './util';
import { median } from '../format';
import { rkA } from '../ramp';

const STEP = 6;
const ARTISTS_SHOWN = 8;
const isSold = (w: any) => String(w.status || '').toLowerCase().includes('sold');
// Older comparable records use source for the listing URL.
const srcOf = (w: any) => sourceOf(w.source_type, sourceOf(w.source, isSold(w) ? 'auction' : 'marketplace'));
const short = (n: number) => (n >= 1e6 ? `$${(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `$${Math.round(n / 1e3)}K` : `$${Math.round(n)}`);

export const SimilarArtists = ({ summary, take, d }: { summary: null | SimilarSummary; take?: string; d: any }) => {
  const M = useM();
  const [selectedArtist, setSelectedArtist] = useState<string | null>(null);
  const [selectedSource, setSelectedSource] = useState<Source | null>(null);
  const [shownN, setShownN] = useState(STEP);
  const [allArtists, setAllArtists] = useState(false);
  const { acquireButton, acquisitionDialog } = useArtworkAcquisition();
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
  const artistWorks = selectedArtist ? all.filter((w) => w.artist_name === selectedArtist) : all;
  const sourceWorks = selectedSource ? all.filter((w) => srcOf(w) === selectedSource) : all;
  const list = selectedSource ? artistWorks.filter((w) => srcOf(w) === selectedSource) : artistWorks;
  const prices = all.map((w) => Number(w.price)).filter((v) => v > 0);
  const artists = [...new Set(all.map((w) => w.artist_name))];
  const perArtist: Record<string, number> = {};
  all.forEach((w) => (perArtist[w.artist_name] = (perArtist[w.artist_name] || 0) + 1));
  const [topArtist, topN] = Object.entries(perArtist).sort((x, y) => y[1] - x[1])[0];

  const big: React.CSSProperties = { fontVariantNumeric: 'tabular-nums', fontFamily: 'var(--display)', fontSize: M ? 24 : 32, fontWeight: 700, lineHeight: 1.1, color: C.tp, margin: 0 };
  const fig = (v: ReactNode, l: string, dt?: string) => (
    <div className="bs" key={l} style={{ backgroundColor: C.card, padding: M ? 12 : '16px 24px', flexDirection: 'column', display: 'flex', minWidth: 0, gap: 2 }}>
      <p style={big}>{v}</p>
      <p style={{ fontWeight: 500, fontSize: 13, color: C.tp, margin: 0 }}>{l}</p>
      {dt && <p style={{ fontSize: 12, color: C.ts, margin: 0 }}>{dt}</p>}
    </div>
  );
  const figs = [
    fig(summary?.artists ?? artists.length, 'artists', topN > 1 ? `most works: ${topArtist} (${topN})` : 'one work each'),
    fig(short(summary?.median_usd ?? median(prices) ?? 0), 'median price', prices.length ? `${short(Math.min(...prices))} – ${short(Math.max(...prices))}` : ''),
  ];

  const toggleArtist = (artist: string) => {
    setSelectedArtist((previous) => previous === artist ? null : artist);
    setShownN(STEP);
  };
  const toggleSource = (source: Source) => {
    setSelectedSource((previous) => previous === source ? null : source);
    setShownN(STEP);
  };
  const srcKeys = (Object.keys(SOURCES) as Source[])
    .filter((s) => all.some((w) => srcOf(w) === s))
    .sort((a, b) => all.filter((w) => srcOf(w) === b).length - all.filter((w) => srcOf(w) === a).length);
  const srcCol = (s: Source) => rkA(srcKeys.indexOf(s), srcKeys.length);
  const sources = srcKeys.map((source) => ({
    source,
    count: artistWorks.filter((w) => srcOf(w) === source).length,
    color: srcCol(source),
  }));
  const chip = (artist: string, count: number) => {
    const sel = selectedArtist === artist;
    return (
      <div
        style={{ backgroundColor: sel ? A(C.secondary, '20') : 'transparent', transition: 'opacity .2s', opacity: selectedArtist && !sel ? 0.4 : 1, display: 'inline-flex', alignItems: 'center', padding: '3px 8px', cursor: 'pointer', borderRadius: 6, fontSize: 12, gap: 6 }}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), toggleArtist(artist))}
        onClick={() => toggleArtist(artist)}
        key={artist}
        aria-pressed={sel}
        role="button"
        tabIndex={0}
      >
        <span style={{ fontWeight: sel ? 600 : 400, color: sel ? C.tp : C.ts }}>{artist}</span>
        <b>{count}</b>
      </div>
    );
  };
  const byArtist = artists.map((a) => [a, perArtist[a]] as [string, number]).sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0]));
  const moreA = byArtist.length - ARTISTS_SHOWN;
  const artShown = allArtists ? byArtist : byArtist.slice(0, ARTISTS_SHOWN);
  const selectedArtistEntry = byArtist.find(([artist]) => artist === selectedArtist);
  if (selectedArtistEntry && !artShown.includes(selectedArtistEntry)) artShown.push(selectedArtistEntry);
  const n = Math.min(Math.max(shownN, STEP), list.length);
  const left = list.length - n;
  const pad = M ? '0 12px 12px' : '0 24px 12px';
  const pts = list.map((a) => ({ x: a.year ? Number(a.year) : NaN, y: Number(a.price), a }));
  const noYear = pts.filter((p) => Number.isNaN(p.x)).length;

  return (
    <SectionBox>
      <SectionHeader info={`Chosen for being near this work's estimate (${pe.estimated_value}), within 3× above or below it, then by look and size. They show what comparable works by similar artists sell for; they are not a check on the estimate.`} desc="Works by other artists that look like this one, priced near its estimate" title="Works by similar artists" take={take} />
      <div style={{ padding: pad }}>
        <div style={{ gridTemplateColumns: M ? 'repeat(2, minmax(0, 1fr))' : 'minmax(0, 1fr) minmax(0, 1fr) minmax(0, 2fr)', display: 'grid', gap: M ? 8 : 12 }}>
          {figs}
          <div className="bs" style={{ gridColumn: M ? '1 / -1' : undefined, minWidth: 0, padding: M ? 12 : '16px 24px', backgroundColor: C.card }}>
            <p style={{ fontWeight: 600, marginBottom: 8, fontSize: 12, marginTop: 0 }}>Source</p>
            <div style={{ backgroundColor: C.border, borderRadius: 5, display: 'flex', height: 10, gap: 2 }}>
              {sources.filter(({ count }) => count > 0).map(({ source, count, color }) => (
                <button
                  key={source}
                  type="button"
                  aria-label={`${SOURCES[source]} ${count}`}
                  aria-pressed={selectedSource === source}
                  onClick={() => toggleSource(source)}
                  style={{ flex: count, minWidth: 4, padding: 0, border: 0, borderRadius: 3, background: color, cursor: 'pointer', opacity: selectedSource && selectedSource !== source ? 0.4 : 1 }}
                />
              ))}
            </div>
            <div style={{ flexWrap: 'wrap', display: 'flex', gap: '4px 6px', marginTop: 10 }}>
              {sources.map(({ source, count, color }) => (
                <button
                  key={source}
                  type="button"
                  aria-pressed={selectedSource === source}
                  onClick={() => toggleSource(source)}
                  style={{ backgroundColor: selectedSource === source ? A(C.secondary, '20') : 'transparent', color: C.ts, border: 0, borderRadius: 6, display: 'inline-flex', alignItems: 'center', padding: '3px 8px', cursor: 'pointer', fontSize: 12, gap: 6 }}
                >
                  <span aria-hidden="true" style={{ background: color, borderRadius: '50%', height: 8, width: 8 }} />
                  {SOURCES[source]} <b style={{ color: C.tp }}>{count}</b>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div style={{ padding: pad }}>
        <div className="bs" style={{ padding: M ? 12 : '16px 24px', backgroundColor: C.card }}>
          <p style={{ fontWeight: 600, marginBottom: 8, fontSize: 12, marginTop: 0 }}>Artist</p>
          <div style={{ flexWrap: 'wrap', display: 'flex', gap: '4px 6px' }}>
            {artShown.map(([artist]) => chip(artist, sourceWorks.filter((w) => w.artist_name === artist).length))}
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
        {(selectedArtist || selectedSource) && (
          <div style={{ alignItems: 'center', flexWrap: 'wrap', display: 'flex', marginTop: 10, gap: 8 }}>
            <p style={{ fontSize: 13, color: C.ts, margin: 0 }}>
              Showing <b style={{ color: C.tp }}>{list.length}</b> of {all.length}
            </p>
            {selectedArtist && (
              <button
                style={{ backgroundColor: A('var(--act)', '20'), padding: '2px 10px', color: 'var(--act)', cursor: 'pointer', fontWeight: 600, borderRadius: 6, fontSize: 12, border: 0 }}
                onClick={() => toggleArtist(selectedArtist)}
                title="Remove this filter"
                type="button"
              >
                {selectedArtist} ✕
              </button>
            )}
            {selectedSource && (
              <button
                style={{ backgroundColor: A('var(--act)', '20'), padding: '2px 10px', color: 'var(--act)', cursor: 'pointer', fontWeight: 600, borderRadius: 6, fontSize: 12, border: 0 }}
                onClick={() => toggleSource(selectedSource)}
                title="Remove this filter"
                type="button"
              >
                {SOURCES[selectedSource]} ✕
              </button>
            )}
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
                  {SOURCES[s]}
                </span>
              ))}
            </div>
          </div>
          <PriceScatter sold={isSold} color={(a) => srcCol(srcOf(a))} points={pts} />
        </div>
      </div>
      <div style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))', padding: M ? '0 12px 12px' : '0 24px 16px', columnGap: M ? 12 : 16, rowGap: M ? 12 : 16, gridAutoRows: '1fr', display: 'grid', width: '100%' }}>
        {list.slice(0, n).map((a, i) => {
          const source = srcOf(a);
          return (
            <ArtworkCard
              byline={`by ${a.artist_name}${a.year ? ` · ${a.year}` : ''}`}
              priceLabel={isSold(a) ? 'Sale price' : 'Asking price'}
              badge={SOURCES[source]}
              key={`${a.title}-${a.artist_name}-${i}`}
              badgeColor={srcCol(source)}
              price={`$${fmtN(a.price)}`}
              match={a.match_percentage}
              height={230}
              w={a}
              footer={acquireButton(a)}
            />
          );
        })}
      </div>
      {acquisitionDialog}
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
