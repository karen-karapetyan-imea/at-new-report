export type SingleAuthenticationImageType = {
  createdAt: string;
  sortOrder: number;
  s3Url: string;
  id: string;
};

export type SingleAuthenticationDataType = {
  images: SingleAuthenticationImageType[];
  paymentAmountDollars: number;
  paymentAmountCents: number;
  checkoutUrl: null | string;
  certificateS3Url: string;
  paymentStatus: string;
  rejectionReason: null;
  stripeSessionId: null;
  adminMessage: string;
  artworkTitle: string;
  artistName: string;
  updatedAt: string;
  createdAt: Date;
  purpose: string;
  service: string;
  medium: string;
  status: string;
  userId: number;
  year: number;
  id: string;
};
