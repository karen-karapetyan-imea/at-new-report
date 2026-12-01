import { ArtworkType } from '../Artworks/constants';

export type CollectionItemType = {
  topValuatedArtwork: { artwork: ArtworkType; value: number };
  avgPerArtwork: null | number;
  notEvaluatedCount: number;
  artworks: ArtworkType[];
  evaluatedCount: number;
  artworksCount: number;
  value: null | number;
  description: string;
  createdAt: string;
  updatedAt: string;
  userId: number;
  name: string;
  id: string;
};

export type CollectionsDataType = {
  items: CollectionItemType[];
  avgPerCollectionValue: null;
  totalValue: null | number;
  totalCollections: number;
  totalArtworks: number;
  totalPages: number;
  pageSize: number;
  page: number;
};
