/**
 * The full valuation under the brief: the report's sections grouped by the summary's four questions
 * (plus the work itself), each group with its finding and each section with a one-line takeaway.
 */
import { ReactNode } from 'react';

import type { BriefData } from '../adapters';

import { ArticlesInterviews } from './ArticlesInterviews';
import { ExhibitionHistory } from './ExhibitionHistory';
import { SameArtistWorks } from './SameArtistWorks';
import { SimilarArtists } from './SimilarArtists';
import { MarketChannels } from './MarketChannels';
import { ArtistOverview } from './ArtistOverview';
import { MarketSection } from './MarketSection';
import { SocialNetwork } from '../../SocialNetwork';
import { SourcePopProvider } from './SourcePop';
import { PriceOutlook } from './PriceOutlook';
import { REPORT_GROUPS } from './groups';
import { NextSteps } from './NextSteps';
import { usdShort, useM } from './util';
import { median, num } from '../format';

type Finding = { c: string; t: string } | null;

const findingsOf = (data: BriefData): Record<string, Finding> => {
  const { positive: pos, risks: neg } = data.signals;
  const grp = (s: { group: string; topic: string }) => (s.topic === 'Standing' ? 'artist' : s.group);
  return Object.fromEntries(
    REPORT_GROUPS.map((g) => {
      if (!g.group) return [g.id, null];
      const p = pos.filter((s) => grp(s) === g.group).length;
      const n = neg.filter((s) => grp(s) === g.group).length;
      const f = n && p ? { t: `${p} positive · ${n} negative`, c: 'f-mixed' } : n ? { t: `${n} negative`, c: 'f-against' } : p ? { t: `${p} positive`, c: 'f-for' } : { t: 'Nothing stands out', c: 'f-even' };
      return [g.id, f];
    }),
  );
};

/** One line under each section's title: what it shows, from the data. */
const takeawaysOf = (d: any, data: BriefData, possessive: string): Record<string, string> => {
  const T: Record<string, string> = {};
  const fa = d.artistOverview?.facts || {};
  const born = fa.born ? [fa.born.year && `Born ${fa.born.year}`, fa.born.place && `${fa.born.year ? 'in' : 'Born in'} ${fa.born.place}`].filter(Boolean).join(' ') : '';
  const ov = [born, fa.lives && `lives and works in ${fa.lives}`].filter(Boolean).join('; ');
  if (ov) T['Artist Overview'] = `${ov[0].toUpperCase()}${ov.slice(1)}.`;
  const comps: any[] = d.similarArtworksSameArtist?.comparables || [];
  if (comps.length) {
    const top = comps.slice(0, 12);
    const m = median(top.map((c) => num(c.price)).filter((v): v is number => !!v));
    T['Current Artist Similar Artworks'] = `${comps.length} of ${possessive} works ranked by price, look and size; the 12 closest ${top.some((c) => /sold/i.test(c.status || '')) ? 'sold for' : 'are listed at'} a median of ${usdShort(m || 0)}.`;
  }
  const sm = data.similarSummary;
  if (sm) T['Similar Artists Artworks'] = `${sm.works} works by ${sm.artists} other artists priced near the estimate, median ${usdShort(sm.median_usd)}.`;
  const ex = d.exhibitions;
  if (ex?.summary) T['Exhibition History'] = `${ex.exhibitionsCount} exhibitions since ${ex.summary.firstYear}, ${ex.summary.recentShows} in the last five years, ${ex.summary.byPrestige?.major || 0} major.`;
  const ar = data.articles;
  if (ar.length) T['Articles & interviews'] = `${ar.length} pieces, ${ar.filter((a) => a.source_type === 'recognised_press').length} from recognised outlets.`;
  const mi = d.marketIntelligence;
  const api = d.artistPerformanceIndex;
  if (mi && api) T.Market = `${mi.artistMarketContext?.career_stage} market, index ${mi.ami}/100; demand ${String(api.demand_label).toLowerCase()} against the market, volatility ${String(api.volatility_label).toLowerCase()}.`;
  const cd: any[] = d.pricePrediction?.chartData || [];
  const r5 = cd[Math.min(5, cd.length - 1)];
  if (r5) T['Price Outlook'] = `Expected around ${usdShort(r5.optimal)} in five years, most likely ${usdShort(r5.conservative)}–${usdShort(r5.optimistic)}.`;
  return T;
};

const Group = ({ children, finding, g }: { g: (typeof REPORT_GROUPS)[number]; children: ReactNode; finding: Finding }) => (
  <section aria-labelledby={`g-${g.id}-h`} id={`g-${g.id}`} className="grp">
    <header className="grp-h">
      <p className="eyebrow">{g.q ? `Question ${g.q}` : g.eyebrow}</p>
      <h2 id={`g-${g.id}-h`}>{g.title}</h2>
      {finding && <span className={`finding ${finding.c}`}>{finding.t}</span>}
    </header>
    <div className="grp-b">{children}</div>
  </section>
);

export const FullReport = ({ possessive, image, data, d }: { possessive: string; data: BriefData; image: string; d: any }) => {
  const M = useM();
  const f = findingsOf(data);
  const T = takeawaysOf(d, data, possessive);
  const G = Object.fromEntries(REPORT_GROUPS.map((g) => [g.id, g]));
  const galleries = (d.marketChannels?.galleries || []).slice(0, 3).map((g: any) => g.name);
  return (
    <SourcePopProvider>
      <section aria-labelledby="full-h" className="handoff" id="full-start">
        <div className="handoff-in">
          <div>
            <p className="eyebrow">Continue reading</p>
            <h2 id="full-h">The full valuation</h2>
            <p>The evidence, grouped by the four questions above.</p>
          </div>
          <nav aria-label="Sections of the full valuation">
            <ul className="sec-index">
              {REPORT_GROUPS.map((g) => (
                <li key={g.id}>
                  <a href={`#g-${g.id}`}>
                    <span>{g.q ? `Q${g.q}` : '·'}</span>
                    {g.short}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
      <div className={M ? 'm' : undefined} id="full">
        <Group finding={f.artist} g={G.artist}>
          <ArtistOverview sources={data.overview.sources} facts={d.artistOverview?.facts} items={data.overview.items} take={T['Artist Overview']} galleries={galleries} />
          <ExhibitionHistory take={T['Exhibition History']} d={d} />
          <ArticlesInterviews take={T['Articles & interviews']} items={data.articles} d={d} />
          <MarketChannels channels={data.marketChannels} />
          {d.socialNetworkAnalysis && (
            <div className="vb-social-panel">
              <SocialNetwork isUnknownArtist={false} />
            </div>
          )}
        </Group>
        <Group finding={f.level} g={G.level}>
          <SameArtistWorks take={T['Current Artist Similar Artworks']} center={image} d={d} />
          <SimilarArtists take={T['Similar Artists Artworks']} summary={data.similarSummary} d={d} />
        </Group>
        <Group finding={f.market} g={G.market}>
          <MarketSection riskReasons={data.riskReasons} take={T.Market} d={d} />
        </Group>
        <Group finding={{ t: 'Outlook, not a signal', c: 'f-even' }} g={G.next}>
          <PriceOutlook take={T['Price Outlook']} d={d} />
        </Group>
        <NextSteps />
        <p className="back">
          <a href="#vb-top">Back to the findings ↑</a>
        </p>
      </div>
    </SourcePopProvider>
  );
};
