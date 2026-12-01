export type TrackingSessionRightSideDataType = {
  marketStrengthLabel: string;
  interestGrowthLabel: string;
  publicPresenceLabel: string;
  marketStrengthScore: number;
  publicPresenceScore: number;
  annualVolumeYoyPct: number;
  interestGrowthRate: number;
  artisticStyles: string[];
  volatilityPeriod: string;
  volatilityLabel: string;
  transactions12m: number;
  recordSaleTitle: null;
  marketStatus: string;
  annualVolume: null;
  liquidity: string;
  birthYear: number;
  recordSale: null;
  deathYear: null;
  marketCap: null;
  artist: string;
};

export type InstitutionalReportsAndResearchDataType = { report: string; source: string };

export type InstitutionalResearchDataType = {
  institutional_reports_and_research: InstitutionalReportsAndResearchDataType[];
};

export type TrackingSessionTopDataType = {
  institutionalResearch: InstitutionalResearchDataType;
  marketLiquidity: string;
  marketRisk: string;
  amiLabel: string;
  momentum: number;
  ami: number;
};

export type ArtNewsArticle = {
  relevanceScore: number;
  sourceDomain: string;
  publishedAt: string;
  sourceName: string;
  imageUrl: string;
  category: string;
  title: string;
  body: string;
  url: string;
};

export type ArtNewsResponse = {
  refreshedAt: null | string;
  articles: ArtNewsArticle[];
};

export const foundationalFeatures = [
  'Artist Overview',
  'Exhibition History',
  'Articles & Interviews',
  'Market Channels',
  'Social Network Analysis',
  'Similar Artworks of Current Artist',
  'Artist Comparable Radar Map',
  'Market Intelligence',
  'Artist Market Context',
];

export const advancedFeatures = [
  'Price Prediction',
  'Artist Artwork Index',
  'Market Performance Details',
  'Similar Artists Artworks',
  'Comparable Analysis Summary',
  'Market Signal Summary',
];

type YearsRange = {
  start: string;
  end: string;
};

export const getYearsArray = ({ start, end }: YearsRange): string[] => {
  const startYear = Number(start);
  const endYear = Number(end);

  return Array.from({ length: endYear - startYear + 1 }, (_, index) => String(startYear + index));
};

export type RecommendationType = {
  customRecommendationId: null;
  artworkCreatedYear: null;
  artworkImageUrl: string;
  artworkTitle: string;
  isBestMatch: boolean;
  artworkUrl: string;
  artistName: string;
  sizeDisplay: null;
  sourceName: null;
  priceUsd: number;
  itemKey: string;
  medium: string;
  source: string;
  saleDate: null;
  score: number;
  status: null;
};

export type RecommendationsDataType = {
  items: RecommendationType[];
  bestMatchCount: number;
  count: number;
};

export type ExternalArtworkDataType = {
  marketplaceArtworkUrl: string;
  artworkCreatedYear: string;
  externalArtworkId: number;
  artworkImageUrl: string;
  mediumDisplay: string;
  artworkTitle: string;
  regularPrice: string;
  requestToBuy: string;
  artistName: string;
  sizeDisplay: null;
  medium: string[];
  sizeUnit: string;
  currency: string;
  height: string;
  width: string;
  score: number;
};
