export type DashboardDataType = {
  activeSubscription: ActiveSubscriptionType;
  portfolioOverview: PortfolioOverviewType;
  portfolioValue: PortfolioValueType;
};

export type PortfolioValueType = {
  topPerformingArtist: string;
  mostValuablePiece: string;
  allPortfolioValue: number;
  avgArtworkValue: number;
};
export type PortfolioOverviewType = {
  evaluatedArtworks: number;
  verifiedSales: number;
  collections: number;
  artworks: number;
};

export type ActiveSubscriptionType = {
  isActive: boolean;
  planName: string;
};
