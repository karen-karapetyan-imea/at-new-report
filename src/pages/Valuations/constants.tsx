export type ValuationItemType = {
  artist: {
    country: string;
    name: string;
    id: string;
  };
  artworkTitle: string;
  completedAt: string;
  artworkId: string;
  createdAt: string;
  updatedAt: string;
  status: string;
  s3Url: string;
  price: number;
  id: string;
};

export type ValuationsDataType = {
  latestValuationDate: string;
  items: ValuationItemType[];
  avgConfidence: number;
  totalValue: number;
  totalPages: number;
  pageSize: number;
  total: number;
  page: number;
};
