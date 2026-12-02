/**
 * 7. The artist's similar works: up to 100 auction lots and listings ranked together, a summary
 * (count, median sale price, for sale now) with a source bar that filters the grid, the cards
 * 12 at a time, and the radar map of the 12 closest.
 */
import { ReactNode, useState } from 'react';

import { SectionHeader, SectionBox, Icon } from './shared';
import { sourceOf, SOURCES, type Source } from './artworkSources';
import { ArtworkCard } from './ArtworkCard';
import { useArtworkAcquisition } from './useArtworkAcquisition';
import { median, num } from '../format';
import { RadarMap } from './RadarMap';
import { useM, A, C } from './util';
import { rkA } from '../ramp';

const STEP = 6;

/** What the price on a card is: a sale, an auction estimate or an asking price. */
const kindOf = (w: any) => {
  const st = String(w.status || '').toLowerCase();
  const src = String(w.source || '').toLowerCase();
  if (st.includes('sold')) return 'sold';
  if (st.includes('estimate') || src === 'auction') return 'upcoming';
  return 'forsale';
};
const PRICE_LABEL = { sold: 'Sale Price', upcoming: 'Auction Estimate', forsale: 'Asking Price' };
const short = (n: number) => (n >= 1e6 ? `$${(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `$${Math.round(n / 1e3)}K` : `$${Math.round(n)}`);

export const SameArtistWorks = ({ center, take, d }: { center: string; take?: string; d: any }) => {
  const M = useM();
  const [selectedSource, setSelectedSource] = useState<Source | null>(null);
  const [shownN, setShownN] = useState(STEP);
  const { acquireButton, acquisitionDialog } = useArtworkAcquisition(d.artist);
  const sa = d.similarArtworksSameArtist || {};
  const all: any[] = ((sa.comparables as any[]) || [...(sa.artworks || []), ...(sa.marketplace_comparables || [])])
    .filter((a) => String(a.source).trim().toLowerCase() !== 'private')
    .sort((a, b) => (b.similarity_score || 0) - (a.similarity_score || 0));
  const list = selectedSource ? all.filter((w) => sourceOf(w.source) === selectedSource) : all;
  const n = Math.min(Math.max(shownN, STEP), list.length);
  const left = list.length - n;

  const sold = all.filter((w) => kindOf(w) === 'sold');
  const sale = all.filter((w) => kindOf(w) === 'forsale');
  const sp = sold.map((w) => num(w.price)).filter((v): v is number => !!v);
  const ap = sale.map((w) => num(w.price)).filter((v): v is number => !!v);
  const P = [...sp, ...ap];
  const big: React.CSSProperties = { fontVariantNumeric: 'tabular-nums', fontFamily: 'var(--display)', fontSize: M ? 24 : 32, fontWeight: 700, lineHeight: 1.1, color: C.tp, margin: 0 };
  const fig = (v: ReactNode, l: string, dt: string) => (
    <div style={{ justifyContent: 'center', flexDirection: 'column', display: 'flex', minWidth: 0, gap: 2 }}>
      <p style={big}>{v}</p>
      <p style={{ fontWeight: 500, fontSize: 13, color: C.tp, margin: 0 }}>{l}</p>
      <p style={{ fontSize: 12, color: C.ts, margin: 0 }}>{dt}</p>
    </div>
  );
  const sources = (Object.keys(SOURCES) as Source[])
    .map((source) => ({ source, label: SOURCES[source], count: all.filter((w) => sourceOf(w.source) === source).length }))
    .filter(({ count }) => count > 0)
    .map((entry, index, entries) => ({ ...entry, color: rkA(index, entries.length) }));
  const pickSource = (source: Source) => {
    setSelectedSource((previous) => (previous === source ? null : source));
    setShownN(STEP);
  };
  const sourceFilterProps = (source: Source, style: React.CSSProperties = {}) => ({
    onKeyDown: (e: React.KeyboardEvent) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), pickSource(source)),
    style: { opacity: selectedSource && selectedSource !== source ? 0.4 : 1, transition: 'opacity .2s', cursor: 'pointer', ...style },
    'aria-pressed': selectedSource === source,
    onClick: () => pickSource(source),
    role: 'button',
    tabIndex: 0,
  });
  const cells = [
    fig(
      <>
        <span style={{ fontSize: M ? 13 : 16, fontWeight: 600, marginRight: 4, color: C.ts }}>Top</span>
        {all.length}
      </>,
      'comparable works',
      'closest by price, look and size',
    ),
    fig(
      P.length ? short(median(P) || 0) : '–',
      'median sale price',
      P.length
        ? `${[sp.length ? `${sp.length} auction sale${sp.length === 1 ? '' : 's'}` : '', ap.length ? `${ap.length} asking price${ap.length === 1 ? '' : 's'}` : ''].filter(Boolean).join(' and ')} · ${short(Math.min(...P))} – ${short(Math.max(...P))}`
        : 'no prices on record',
    ),
    fig(sale.length, 'for sale now', ap.length ? `median asking ${short(median(ap) || 0)}` : 'asking prices on request'),
    <div style={{ justifyContent: 'center', flexDirection: 'column', display: 'flex', minWidth: 0 }} key="source">
      <p style={{ fontWeight: 600, marginBottom: 8, fontSize: 12, marginTop: 0, color: C.tp }}>Source</p>
      <div style={{ backgroundColor: C.border, overflow: 'hidden', borderRadius: 5, display: 'flex', height: 10, gap: 2 }}>
        {sources.map(({ source, label, count, color }) => (
          <div title={`${label}: ${count} · click to filter`} key={source} {...sourceFilterProps(source, { flex: count, background: color, minWidth: 4 })} />
        ))}
      </div>
      <div style={{ flexWrap: 'wrap', display: 'flex', gap: '4px 6px', marginTop: 10 }}>
        {sources.map(({ source, label, count, color }) => (
          <div key={source} {...sourceFilterProps(source, { backgroundColor: selectedSource === source ? A(C.secondary, '20') : 'transparent', display: 'inline-flex', alignItems: 'center', padding: '3px 8px', borderRadius: 6, fontSize: 12, gap: 6 })}>
            <span style={{ background: color, borderRadius: '50%', flex: 'none', height: 8, width: 8 }} />
            <span style={{ fontWeight: selectedSource === source ? 600 : 400, color: selectedSource === source ? C.tp : C.ts }}>{label}</span>
            <b>{count}</b>
          </div>
        ))}
      </div>
    </div>,
  ];
  const legendCard = (children: ReactNode) => (
    <div style={{ backgroundColor: C.card, flexDirection: 'column', padding: '14px 16px', display: 'flex', width: '100%', gap: 10 }} className="bs">
      {children}
    </div>
  );
  const sizeRow = (size: number, t: string, s: string) => (
    <div style={{ alignItems: 'center', display: 'flex', gap: 12 }}>
      <Icon color="var(--r1)" name="circle" size={size} fill />
      <div style={{ flexDirection: 'column', display: 'flex' }}>
        <p style={{ fontWeight: 700, fontSize: 12, margin: 0 }}>{t}</p>
        <p style={{ fontSize: 10, color: C.ts, margin: 0 }}>{s}</p>
      </div>
    </div>
  );
  const mediumRow = (t: string, last = false) => (
    <div style={{ alignItems: 'center', display: 'flex', gap: 12, ...(last ? { borderBottom: `1px solid ${C.border}`, paddingBottom: 12 } : {}) }}>
      <Icon color="var(--r1)" name="circle" size={14} fill />
      <p style={{ fontWeight: 600, fontSize: 12, margin: 0 }}>{t}</p>
    </div>
  );
  const small = (t: string, bold = false) => <p style={{ fontWeight: bold ? 700 : 500, fontSize: bold ? 12 : 12, margin: 0 }}>{t}</p>;

  return (
    <SectionBox>
      <SectionHeader info="Ranked by price, look and size against this work. Sale prices are public results and selected private transactions; asking prices can differ from what a work sells for (commissions, guarantees, unsold inventory). Select a source in the chart or legend to filter the grid." desc="Comparable Works From the Same Artist" title="Current Artist Similar Artworks" take={take} />
      <div style={{ padding: M ? '0 12px 12px' : '0 24px 12px' }}>
        <div style={{ gridTemplateColumns: M ? '1fr 1fr' : 'repeat(3,minmax(0,1fr)) minmax(0,1.5fr)', padding: M ? 12 : '20px 24px', backgroundColor: C.card, rowGap: M ? 16 : 0, display: 'grid' }} className="bs">
          {cells.map((c, i) => (
            <div
              style={
                M
                  ? i === 3
                    ? { borderTop: `1px solid ${C.border}`, gridColumn: '1 / -1', paddingTop: 12 }
                    : { borderLeft: i % 2 ? `1px solid ${C.border}` : 'none', paddingLeft: i % 2 ? 16 : 0 }
                  : { borderLeft: i ? `1px solid ${C.border}` : 'none', paddingLeft: i ? 28 : 0, padding: '0 24px' }
              }
              key={i}
            >
              {c}
            </div>
          ))}
        </div>
        <div style={{ alignItems: 'center', flexWrap: 'wrap', display: 'flex', marginTop: 10, gap: 10 }}>
          {selectedSource && (
            <>
              <p style={{ fontSize: 13, color: C.ts, margin: 0 }}>
                Showing <b style={{ color: C.tp }}>{list.length}</b> of {all.length}
              </p>
              <span
                style={{ backgroundColor: A('var(--act)', '20'), padding: '2px 10px', color: 'var(--act)', cursor: 'pointer', fontWeight: 600, borderRadius: 6, fontSize: 12 }}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), pickSource(selectedSource))}
                title="Remove this filter"
                onClick={() => pickSource(selectedSource)}
                role="button"
                tabIndex={0}
              >
                {SOURCES[selectedSource]} ✕
              </span>
            </>
          )}
        </div>
      </div>
      <div style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))', padding: M ? '0 12px 12px 12px' : '0 24px 16px 24px', columnGap: M ? 12 : 16, justifyItems: 'center', rowGap: M ? 12 : 16, gridAutoRows: '1fr', display: 'grid', width: '100%' }}>
        {list.slice(0, n).map((w, i) => {
          const source = sourceOf(w.source);
          return (
            <ArtworkCard
              price={w.price || 'Price on request'}
              match={w.similarity_score}
              key={`${w.title}-${i}`}
              priceLabel={PRICE_LABEL[kindOf(w)]}
              badgeColor={sources.find((entry) => entry.source === source)?.color ?? C.secondary}
              badge={SOURCES[source]}
              height={250}
              w={w}
              footer={acquireButton(w)}
            />
          );
        })}
      </div>
      {acquisitionDialog}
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
      <div style={{ borderBottom: `1px solid ${C.border}` }} />
      <div style={{ flexDirection: 'column', display: 'flex' }}>
        <SectionHeader
          desc="Visual market analysis: Same-artist artworks positioned by sales channel (angle) and similarity score (distance from center). Size represents physical dimensions, thumbnails show artwork character."
          title="Artist Comparable Radar Map"
        />
        <div style={{ flexDirection: 'column', padding: M ? 12 : 24, display: 'flex' }}>
          <div style={{ alignItems: M ? 'stretch' : 'center', flexDirection: M ? 'column' : 'row', gap: M ? 12 : 28, display: 'flex' }}>
            <div style={{ justifyContent: 'center', alignItems: 'center', display: 'flex', minWidth: 0, flex: 1 }}>
              <RadarMap centerCrop={d.inputImageCrop} works={all.slice(0, 12)} center={center} />
            </div>
            <div style={{ width: M ? '100%' : 300, flexDirection: 'column', display: 'flex', flex: 'none' }}>
              <p style={{ fontSize: M ? 12 : 14, fontWeight: 500, margin: 0 }}>Visual Layers &amp; Legend</p>
              <div style={{ flexDirection: 'column', display: 'flex', width: '100%', marginTop: 12, gap: 12 }}>
                {legendCard(
                  <>
                    {small('Size Layer (physical dimensions)')}
                    {sizeRow(22, 'Small (<36")', 'Compact artworks')}
                    {sizeRow(30, 'Medium (36-42")', 'Standard size range')}
                    {sizeRow(38, 'Large (>42")', 'Statement pieces')}
                  </>,
                )}
                {legendCard(
                  <>
                    {small('Medium Layer (material type)')}
                    {mediumRow('Oil on canvas')}
                    {mediumRow('Acrylic')}
                    {mediumRow('Mixed media', true)}
                    <p style={{ marginTop: 'auto', marginBottom: 0, fontSize: 10, color: C.ts }}>Shown in artwork thumbnails and tooltips</p>
                  </>,
                )}
                {legendCard(
                  <>
                    {small('Status & Positioning')}
                    <div style={{ alignItems: 'center', display: 'flex', gap: 12 }}>
                      <Icon name="checkCircle" color="var(--r1)" size={22} fill />
                      <div style={{ flexDirection: 'column', display: 'flex' }}>
                        {small('Sold Transaction', true)}
                        <p style={{ fontSize: 10, color: C.ts, margin: 0 }}>Confirmed final price</p>
                      </div>
                    </div>
                    <div style={{ borderBottom: `1px solid ${C.border}`, alignItems: 'center', paddingBottom: 12, display: 'flex', gap: 12 }}>
                      <Icon color="var(--r1)" name="circle" size={22} />
                      <div style={{ flexDirection: 'column', display: 'flex' }}>
                        {small('Asking Price', true)}
                        <p style={{ fontSize: 10, color: C.ts, margin: 0 }}>Listed, not sold</p>
                      </div>
                    </div>
                    <div style={{ flexDirection: 'column', marginTop: 'auto', display: 'flex' }}>
                      {small('Distance = Similarity', true)}
                      <p style={{ fontSize: 10, color: C.ts, margin: 0 }}>Closer to center = Higher match score based on medium, size, period, and subject</p>
                    </div>
                  </>,
                )}
              </div>
            </div>
          </div>
          <div style={{ border: `1px solid ${C.border}`, backgroundColor: C.card, borderRadius: 6, marginTop: 24, padding: 16 }}>
            <div style={{ alignItems: 'center', display: 'flex', gap: 6 }}>
              <Icon color={C.ts} name="info" size={14} fill />
              <p style={{ fontWeight: 700, fontSize: 12, margin: 0 }}>Price Normalization Applied</p>
            </div>
            <p style={{ marginBottom: 0, fontSize: 12, marginTop: 4, color: C.ts }}>
              All prices adjusted for inflation, auction premiums, and platform fees to enable direct comparison across different sales channels and time periods.
            </p>
          </div>
        </div>
      </div>
    </SectionBox>
  );
};
