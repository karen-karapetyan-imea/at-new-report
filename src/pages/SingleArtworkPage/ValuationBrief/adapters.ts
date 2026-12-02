/**
 * Turns the backend's valuation dict (`valuation_data`) into the shapes the valuation brief reads.
 * Ported from the report page's data script (make_page.py, 2026-11-27): nothing is invented, and
 * where the output has no value the field stays empty and the page shows less.
 */
import { num } from './format';

export type SignalGroup = 'artist' | 'artwork' | 'market';

export type Signal = {
  figure: null | string;
  section: number;
  group: SignalGroup;
  topic: string;
  text: string;
};

export type NeutralSignal = { reading: string; section: number; topic: string };

export type OverviewSource = { name: string; url: string; n: number };

export type BriefData = {
  overview: { items: { title: string; text: string; key: string }[]; sources: OverviewSource[] };
  signals: { neutral: NeutralSignal[]; positive: Signal[]; risks: Signal[] };
  similarSummary: null | SimilarSummary;
  riskReasons: Record<string, string>;
  marketChannels: Record<string, any>;
  articles: any[];
  pronoun: string;
  raw: any;
};

export type SimilarSummary = { median_usd: number; listings: number; auction: number; artists: number; works: number };

const domain = (u?: string) => {
  const m = String(u || '').match(/^https?:\/\/([^/?#]+)/);
  return m ? m[1].replace(/^www\./, '').toLowerCase() : '';
};

const decode = (s: string) => {
  const el = document.createElement('textarea');
  el.innerHTML = s;
  return el.value;
};

// ---------------------------------------------------------------- artist overview: plain text with [n] citations
const PRETTY: Record<string, string> = {
  fondationlouisvuitton: 'Fondation Louis Vuitton',
  benbrownfinearts: 'Ben Brown Fine Arts',
  armenianweekly: 'The Armenian Weekly',
  liveauctioneers: 'LiveAuctioneers',
  myartbroker: 'MyArtBroker',
  finance: 'Yahoo Finance',
  christies: "Christie's",
  sothebys: "Sotheby's",
  ideelart: 'IdeelArt',
  moma: 'MoMA',
};
const OVERVIEW_KEYS = ['life', 'style', 'materials', 'themes', 'standing'];

const overviewOf = (d: any) => {
  const sources = new Map<string, OverviewSource>();
  const cite = (name: string, url: string) => {
    const pretty = PRETTY[name.toLowerCase().replace(/[^a-z]/g, '')] || name;
    if (!sources.has(pretty)) sources.set(pretty, { url: url.split('?')[0], n: sources.size + 1, name: pretty });
    return (sources.get(pretty) as OverviewSource).n;
  };
  const items = ((d.artistOverview?.items as any[]) || []).map((it, i) => {
    let h = String(it.description || '');
    h = h.replace(/<a href="([^"]+)"[^>]*>(.*?)<\/a>/g, (_m, url, name) => `\uE000${cite(decode(name), url)}\uE001`);
    h = h.replace(/<(em|i)>(.*?)<\/\1>/g, '*$2*');
    h = h.replace(/<\/p>\s*<p[^>]*>/g, '\n\n');
    h = decode(h.replace(/<[^>]+>/g, '')).replace(/[ \t]+/g, ' ');
    h = h.replace(/(?:\s*\uE000\d+\uE001)+/g, (m) => ` [${[...new Set(m.match(/\d+/g) || [])].join(', ')}]`);
    h = h.replace(/([.!?])\s+(\[[\d, ]+\])/g, ' $2$1');
    h = h.replace(/ +([.,;:])/g, '$1').replace(/ \]/g, ']').trim();
    h = h.replace(/\s+(\[[\d, ]+\])/g, ' $1');
    return { key: OVERVIEW_KEYS[i] || `s${i}`, title: it.title, text: h };
  });
  return { sources: [...sources.values()], items };
};

/** The pronoun the sourced biography uses; neutral when it does not say. */
const pronounOf = (text: string) => {
  const she = (text.match(/\b(she|her|hers)\b/gi) || []).length;
  const he = (text.match(/\b(he|his|him)\b/gi) || []).length;
  if (she > 2 * Math.max(he, 1)) return 'her';
  if (he > 2 * Math.max(she, 1)) return 'his';
  return 'their';
};

// ---------------------------------------------------------------- articles: outlet name, title without the outlet
const OUTLETS: Record<string, string> = {
  'contemporary.burlington.org.uk': 'Burlington Contemporary',
  'interviewmagazine.com': 'Interview Magazine',
  'theartnewspaper.com': 'The Art Newspaper',
  'sueddeutsche.de': 'Süddeutsche Zeitung',
  'brooklynrail.org': 'The Brooklyn Rail',
  'wsj.com': 'The Wall Street Journal',
  'hyperallergic.com': 'Hyperallergic',
  'faz.net': 'Frankfurter Allgemeine',
  'nytimes.com': 'The New York Times',
  'theartstory.org': 'The Art Story',
  'telegraph.co.uk': 'The Telegraph',
  'theguardian.com': 'The Guardian',
  'newyorker.com': 'The New Yorker',
  'news.artnet.com': 'Artnet News',
  'apollo-magazine.com': 'Apollo',
  'designboom.com': 'Designboom',
  'ft.com': 'Financial Times',
  'spiegel.de': 'Der Spiegel',
  'dw.com': 'Deutsche Welle',
  'artforum.com': 'Artforum',
  'observer.com': 'Observer',
  'youtube.com': 'YouTube',
  'artnews.com': 'ARTnews',
  'artnet.com': 'Artnet',
  'frieze.com': 'Frieze',
  'forbes.com': 'Forbes',
  'zeit.de': 'Die Zeit',
  'tate.org.uk': 'Tate',
  'artsy.net': 'Artsy',
  'vogue.com': 'Vogue',
  'ocula.com': 'Ocula',
  'bbc.co.uk': 'BBC',
  'moma.org': 'MoMA',
  'bbc.com': 'BBC',
};
const key = (s: string) => s.toLowerCase().replace('the ', '').replace(/[^a-z0-9]/g, '');

const outletOf = (url: string, title: string) => {
  const dm = domain(url);
  if (OUTLETS[dm]) return OUTLETS[dm];
  const parts = dm.split('.');
  const core =
    parts.length > 2 && ['co', 'com', 'org'].includes(parts[parts.length - 2])
      ? parts[parts.length - 3]
      : parts.length > 1
        ? parts[parts.length - 2]
        : dm;
  // the outlet's own spelling, when the page title ends with it
  const m = String(title || '').match(/^.*\S\s*(?:\||–|—| - )\s*([^|–—]+)$/);
  if (m && key(m[1]) && (key(core).includes(key(m[1])) || key(m[1]).includes(key(core))) && m[1].length < 40)
    return m[1].trim();
  return dm;
};

const articlesOf = (d: any) =>
  ((d.articlesInterviews?.items as any[]) || []).map((it) => {
    const outlet = outletOf(it.url, it.title);
    let t = String(it.title || '');
    const ko = key(outlet).slice(0, 8);
    for (let i = 0; i < 3; i++) {
      const m = t.match(/^(.*\S)\s*(?:\||–|—| - )\s*([^|–—]+)$/);
      if (
        m &&
        ko &&
        (key(m[2]).slice(0, 8) === ko || key(m[2]).includes(ko) || ['article', 'interview', 'news'].includes(key(m[2])))
      ) {
        t = m[1];
        continue;
      }
      break;
    }
    const lead = t.match(/^([^|–—]+?)\s*(?:–|—|\|)\s*(.+)$/);
    if (lead && key(lead[1]) === key(outlet)) t = lead[2];
    return { ...it, title: t.trim(), outlet };
  });

// ---------------------------------------------------------------- market channels: a role on every entry
const ROLE_DEFAULT: Record<string, string> = {
  online_marketplaces: 'marketplace',
  museums: 'exhibited',
  galleries: 'gallery',
  auctions: 'house',
};
const DATABASES = [
  'liveauctioneers',
  'artmarketapi',
  'myartbroker',
  'findartinfo',
  'invaluable',
  'mutualart',
  'artprice',
  'barnebys',
  'lot-art',
  'arcadja',
  'askart',
  'artnet',
  'artsy',
];

const channelsOf = (d: any) => {
  const mc = d.marketChannels || {};
  const out: Record<string, any> = { official_website: mc.official_website || {}, wikipedia: mc.wikipedia || {} };
  Object.entries(ROLE_DEFAULT).forEach(([k, fallback]) => {
    out[k] = ((mc[k] as any[]) || []).map((e) => {
      const role =
        e.role ||
        (k === 'auctions' && DATABASES.some((x) => domain(e.url).includes(x)) ? 'database' : fallback);
      return { ...e, role };
    });
  });
  return out;
};

// ---------------------------------------------------------------- market intelligence: what each risk rests on
const riskReasonsOf = (d: any) => {
  const mi = d.marketIntelligence || {};
  const api = d.artistPerformanceIndex || {};
  const lots = (d.similarArtworksSameArtist?.auctionResults?.auction_results as any[]) || [];
  const years = new Set(
    lots.filter((r) => r.date_sold && (num(r.sold_price) || 0) > 0).map((r) => Number(String(r.date_sold).slice(0, 4))),
  );
  const rr: Record<string, string> = {};
  const vol = api.volatility_label ? String(api.volatility_label).toLowerCase() : '';
  if (mi.price_trend_per_year != null) {
    const pct = Math.round(mi.price_trend_per_year * 100);
    rr.market = `prices ${pct >= 0 ? '+' : ''}${pct}% a year (size-adjusted)${vol ? ` · ${vol} volatility` : ''}`;
  } else if (vol && !vol.includes('no data')) {
    rr.market = `${vol} volatility (price spread, last 3 years)`;
  }
  if (years.size) {
    const last = Math.max(...years);
    rr.artist = `auction sales in ${[...years].filter((y) => y > last - 10).length} of the last 10 years`;
  }
  if (mi.price_share_of_sales != null && mi.price_share_sales)
    rr.artwork = `${Math.round(mi.price_share_of_sales * 100)}% of the artist's ${mi.price_share_sales} recent sales in this medium sold for less`;
  if (api.sales_velocity) rr.liquidity = `${api.sales_velocity} auction sales a year (last 3 years)`;
  return rr;
};

// ---------------------------------------------------------------- signals: topic, question and figure for each sentence
const TOPICS: [RegExp, string, SignalGroup, number, null | RegExp][] = [
  [/^More than one artist may be named/, 'Identity', 'artist', 2, null],
  [/^The estimate is (above|within)/, 'Price precedent', 'artwork', 9, /\d+%/],
  [
    /^(The artist sells often at auction|Few auction sales|Thin market|No auction or marketplace sales|\d+ works by the artist (have sold|are sold or offered) on)/,
    'Market activity',
    'market',
    9,
    /about [\d.,]+(?: works)? a year|\d+ works/,
  ],
  [/^Auction prices/, 'Price trend', 'market', 9, /\d+% (?:below|a year)/],
  [/^([A-Z][\w -]+ (market|reputation):|Early-career artist|Established career)/, 'Standing', 'artist', 9, /over \$[\d.]+[MK]?|\d+\/100/],
  [/^(Museum collections hold|Museum holdings|No museum collection)/, 'Museums', 'artist', 9, null],
  [/^Shown at/, 'Exhibitions', 'artist', 4, /\d+ major exhibitions/],
  [/^(Covered by recognised press|No press coverage)/, 'Press', 'artist', 5, /\d+ of the \d+/],
  [/^The artist is in the press now/, 'Recent press', 'artist', 5, /\d+ of the \d+/],
  [/^The artist's auction prices/, 'Volatility', 'market', 11, /(?:low|high) spread/],
  [/^(Strong comparable data|Insufficient comparable data)/i, 'Comparable sales', 'artwork', 9, null],
  [/^Higher price tier/i, 'Price tier', 'artwork', 9, null],
  [/^(No social media presence|Limited social media presence)/i, 'Social presence', 'artist', 7, null],
  [/^Scholarly attention/i, 'Critical coverage', 'artist', 5, null],
  [/^High price volatility/i, 'Volatility', 'market', 11, null],
];

const structure = (raw: any): Signal => {
  const text = typeof raw === 'string' ? raw : String(raw?.text || '');
  const hit = TOPICS.find(([pattern]) => pattern.test(text));
  const [, topic, group, section, figure] = hit || [null, 'Market', 'market', 9, null];
  const m = figure ? text.match(figure) : null;
  return { figure: m ? m[0] : null, section, group, topic, text };
};

const signalsOf = (d: any, articles: any[]) => {
  const ms = d.marketSignal || {};
  const positive = ((ms.positive_signals as any[]) || []).map(structure).filter((signal) => signal.text.trim());
  const risks = ((ms.potential_risks as any[]) || []).map(structure).filter((signal) => signal.text.trim());
  const fired = new Set([...positive, ...risks].map((s) => s.topic));
  const neutral: NeutralSignal[] = [];
  const amc = d.marketIntelligence?.artistMarketContext || {};
  if (!fired.has('Market activity') && amc.market_activity)
    neutral.push({ reading: amc.market_activity, topic: 'Market activity', section: 9 });
  if (!fired.has('Recent press') && articles.some((a) => a.published_date))
    neutral.push({ reading: 'no clear rise', topic: 'Recent press', section: 5 });
  return { positive, neutral, risks };
};

// ---------------------------------------------------------------- similar artists: the summary line
const similarSummaryOf = (d: any): null | SimilarSummary => {
  const sx = d.similarArtistArtworks || {};
  const works = ((Array.isArray(sx.comparable_works) ? sx.comparable_works : sx.artworks) as any[]) || [];
  const list = works.slice(0, 100);
  if (!list.length) return null;
  const prices = list
    .map((w) => num(w.price) || 0)
    .filter((p) => p > 0)
    .sort((a, b) => a - b);
  const auction = list.filter((w) => String(w.status || '').toLowerCase().includes('sold')).length;
  return {
    median_usd: prices.length ? Math.round(prices[prices.length >> 1]) : 0,
    artists: new Set(list.map((w) => w.artist_name)).size,
    listings: list.length - auction,
    works: list.length,
    auction,
  };
};

export const toBriefData = (d: any): BriefData => {
  const overview = overviewOf(d);
  const articles = articlesOf(d);
  return {
    pronoun: pronounOf(overview.items.map((x) => x.text).join(' ')),
    similarSummary: similarSummaryOf(d),
    signals: signalsOf(d, articles),
    marketChannels: channelsOf(d),
    riskReasons: riskReasonsOf(d),
    overview,
    articles,
    raw: d,
  };
};

/** The image URL of a work in any of the backend's lists (S3 copy first). */
export const imageOf = (w: any): string => w?.s3_image_url || w?.image_url || w?.image || '';
