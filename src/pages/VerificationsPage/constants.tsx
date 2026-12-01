export type SingleVerificationType = {
  documents: {
    paymentRecord: {
      paymentDocumentType: string;
      originalFilename: string;
      contentType: string;
      createdAt: string;
      s3Url: string;
      slot: string;
      id: string;
    };
    saleRecord: {
      originalFilename: string;
      contentType: string;
      createdAt: string;
      s3Url: string;
      slot: string;
      id: string;
    };
    other: {
      originalFilename: string;
      contentType: string;
      createdAt: string;
      s3Url: string;
      slot: string;
      id: string;
    }[];
    supportingNote: string;
  };
  sale: {
    galleryBuyerName: null | string;
    galleryCountry: null | string;
    buyerFullName: null | string;
    paidInFull: boolean | string;
    buyerCountry: null | string;
    galleryEmail: null | string;
    galleryName: null | string;
    buyerEmail: null | string;
    buyerPhone: null | string;
    paymentMethod: string;
    saleChannel: string;
    saleDate: string;
    currency: string;
    price: number;
  };
  artwork: {
    creationYear: number;
    objectType: string;
    artistName: string;
    sizeUnit: string;
    medium: string;
    height: number;
    s3Url: string;
    title: string;
    width: number;
    depth: number;
  };
  review: {
    imageDisplayPermissionAcceptedAt: boolean | null;
    showArtworkImage: boolean;
    certVisibility: string;
    showSalePrice: boolean;
  };
  currentStep: {
    name: string;
    step: number;
  };
  progress: VerificationProgressType[];
  declarationAcceptedAt: string;
  verificationFeeCents: number;
  approvedDocumentS3Url: null;
  certificateS3Url: string;
  paymentCheckoutUrl: null;
  verificationUrl: null;
  submittedAt: string;
  paymentStatus: null;
  workspaceId: number;
  verifiedAt: string;
  createdAt: string;
  updatedAt: string;
  publicId: string;
  status: string;
  userId: number;
  reason: null;
  notes: null;
  id: string;
};

export type VerificationProgressType = {
  description: null | string;
  createdAt: null | string;
  projected: boolean;
  eventType: string;
  status: string;
  title: string;
  id: null;
};

export type VerificationsDataType = {
  items: SingleVerificationType[];
  totalCount: number;
};

export const TableColumns = [
  {
    headerName: 'ARTWORK',
    field: 'artwork',
    width: '38%',
  },
  {
    headerName: 'SALE',
    field: 'sale',
    width: '32%',
  },
  {
    headerName: 'STATUS',
    field: 'status',
    width: '15%',
  },
  {
    field: 'actions',
    headerName: '',
    width: '15%',
  },
];

export const PaymentMethodOptions = [
  { value: 'BANK_TRANSFER', label: 'Bank transfer' },
  { label: 'Card payment', value: 'CARD_PAYMENT' },
  { value: 'PAYPAL_OR_ONLINE', label: 'Paypal or online' },
  { value: 'GALLERY_OR_MARKETPLACE', label: 'Gallery or marketplace' },
  { value: 'CASH', label: 'Cash' },
  { value: 'OTHER', label: 'Other' },
];
