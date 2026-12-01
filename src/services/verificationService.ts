import createAxiosInstance from '../api/axios';

export const uploadTransactionDealInfo = (data: {
  payload: {
    deliveryLocation: string;
    paymentMethod: string[];
    transactionType: string;
    location: string;
    currency: string;
    price: number;
    date: string;
  };
  transactionId: string;
}) => {
  try {
    const response = createAxiosInstance().post(
      `api/v1/transaction/${data.transactionId}/deal-info`,
      data.payload,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const uploadBuyerInfo = (data: {
  payload: {
    buyerType?: string;
    fullName: string;
    country: string;
    phone?: string;
    email: string;
  };
  transactionId: string;
}) => {
  try {
    const response = createAxiosInstance().post(
      `/api/v1/transaction/${data.transactionId}/buyer-info`,
      data.payload,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const uploadProof = async (data: { transactionId: string; proof_type: string; payload: FormData }) => {
  try {
    const axiosConfig = {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    };

    const response = await createAxiosInstance().post(
      `api/v1/transaction/${data.transactionId}/proof-uploads?proof_type=${data.proof_type}`,
      data.payload,
      axiosConfig,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const submitTransaction = (transactionId: string) => {
  try {
    const response = createAxiosInstance().post(`/api/v1/transaction/${transactionId}/submit`, {});
    return response;
  } catch (error) {
    throw error;
  }
};

export const downloadTransactionGet = (transactionId: string) => {
  try {
    const response = createAxiosInstance().get(`/api/v1/transaction/${transactionId}/download`, {
      responseType: 'blob',
    });
    return response;
  } catch (error) {
    throw error;
  }
};

////

export const createVerification = () => {
  try {
    const response = createAxiosInstance().post('/api/v1/verifications', {});
    return response;
  } catch (error) {
    throw error;
  }
};

export const patchAboutArtworkData = (data: {
  payload: {
    distinguishingFeatures: null | string;
    creationYearCirca: boolean | null;
    signatureMarkings: null | string;
    inventoryNumber: null | string;
    objectType: null | string;
    edition: null | string;
    creationYear: number;
    depth: null | number;
    artistName: string;
    sizeUnit: string;
    medium: string;
    height: number;
    title: string;
    width: number;
  };
  verificationId: string;
}) => {
  try {
    const response = createAxiosInstance().patch(
      `/api/v1/verifications/${data.verificationId}/artwork`,
      data.payload,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const uploadVerificationPhotos = async (data: { verificationId: string; payload: FormData }) => {
  try {
    const axiosConfig = {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    };

    const response = await createAxiosInstance().post(
      `/api/v1/verifications/${data.verificationId}/photos`,
      data.payload,
      axiosConfig,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const patchSaleData = (data: {
  payload: {
    galleryBuyerName: null | string;
    galleryCountry: null | string;
    buyerFullName: null | string;
    galleryEmail: null | string;
    buyerCountry: null | string;
    galleryName: null | string;
    buyerEmail: null | string;
    buyerPhone: null | string;
    paymentMethod: string;
    saleChannel: string;
    paidInFull: boolean;
    saleDate: string;
    currency: string;
    price: number;
  };
  verificationId: string;
}) => {
  try {
    const response = createAxiosInstance().patch(
      `/api/v1/verifications/${data.verificationId}/sale`,
      data.payload,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const uploadVerificationDocuments = async (data: { verificationId: string; payload: FormData }) => {
  try {
    const axiosConfig = {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    };

    const response = await createAxiosInstance().post(
      `/api/v1/verifications/${data.verificationId}/documents`,
      data.payload,
      axiosConfig,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const patchReviewData = (data: {
  payload: {
    imageDisplayPermissionAccepted: boolean | null;
    showArtworkImage: boolean;
    certVisibility: string;
    showSalePrice: boolean;
  };
  verificationId: string;
}) => {
  try {
    const response = createAxiosInstance().patch(
      `/api/v1/verifications/${data.verificationId}/review`,
      data.payload,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const submitVerification = (verificationId: string) => {
  try {
    const response = createAxiosInstance().post(`/api/v1/verifications/${verificationId}/submit`, {
      declarationAccepted: true,
    });
    return response;
  } catch (error) {
    throw error;
  }
};

export const getVerificationsData = () => {
  try {
    // const response = createAxiosInstance().get('/api/v1/verifications?status=DRAFT');
    const response = createAxiosInstance().get('/api/v1/verifications');
    return response;
  } catch (error) {
    throw error;
  }
};

export const getTransaction = (verificationId: string) => {
  try {
    const response = createAxiosInstance().get(`/api/v1/verifications/${verificationId}`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const downloadVerificationCertificate = (verificationId: string) => {
  try {
    const response = createAxiosInstance().get(`/api/v1/verifications/${verificationId}/download`, {
      responseType: 'blob',
    });
    return response;
  } catch (error) {
    throw error;
  }
};

export const getVerificationQRCode = (verificationId: string) => {
  try {
    const response = createAxiosInstance().get(`api/v1/verifications/public/${verificationId}/qr-code`, {
      responseType: 'blob',
    });
    return response;
  } catch (error) {
    throw error;
  }
};

export const getVerificationCertificate = (verificationId: string) => {
  try {
    const response = createAxiosInstance().get(`api/v1/verifications/${verificationId}/certificate`, {
      responseType: 'json',
    });
    return response;
  } catch (error) {
    throw error;
  }
};
