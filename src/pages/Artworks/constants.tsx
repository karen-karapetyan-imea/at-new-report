export type ArtworksDataType = {
  items: ArtworkType[];
  totalPages: number;
  pageSize: number;
  total: number;
  page: number;
};

export type ArtistDataType = {
  country: null | string;
  createdAt: string;
  updatedAt: string;
  birthYear: null;
  name: string;
  id: string;
  bio: null;
};

export type ArtworkType = {
  valuationStatus: string;
  artist: ArtistDataType;
  createdAt: string;
  updatedAt: string;
  ownership: string;
  sizeUnit: string;
  gallery: never[];
  isBasic: boolean;
  imageUrl: null;
  s3Url: string;
  title: string;
  size: string;
  year: number;
  id: string;
};

export enum ValuationSStatusEnum {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  FAILED = 'FAILED',
}

export const TableColumns = [
  {
    headerName: 'ARTIST',
    field: 'artist',
    width: '24%',
  },
  {
    headerName: 'ARTWORK TITLE',
    field: 'title',
    width: '31%',
  },
  {
    headerName: 'UPLOAD DATE',
    field: 'createdAt',
    width: '15%',
  },
  {
    headerName: 'VALUATIONS',
    field: 'valuationStatus',
    width: '20%',
  },
  {
    headerName: 'ACTIONS',
    field: 'actions',
    width: '8%',
  },
];

export type DocumentType = {
  custom_document_type: string;
  document_type: string;
  file: File | null;
  id: string;
};

export const DocumentTypeOptions = [
  { label: 'Certificate of authenticity', value: 'CERTIFICATE_OF_AUTHENTICITY' },
  { label: 'Purchase invoice', value: 'PURCHASE_INVOICE' },
  { label: 'Provenance document', value: 'PROVENANCE_DOCUMENT' },
  { label: 'Ownership agreement', value: 'OWNERSHIP_AGREEMENT' },
  { label: 'Gallery receipt', value: 'GALLERY_RECEIPT' },
  { label: 'Appraisal report', value: 'APPRAISAL_REPORT' },
  { label: 'Exhibition document', value: 'EXHIBITION_DOCUMENT' },
  { label: 'Other', value: 'OTHER' },
];

export const getValidItems = (data: DocumentType[]) => {
  return data.filter((item) => {
    const documentType = Boolean(
      item.document_type ? (item.document_type === 'OTHER' ? item.custom_document_type : true) : false,
    );
    const hasFile = item.file;

    return documentType && hasFile;
  });
};
