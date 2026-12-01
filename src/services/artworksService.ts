import createAxiosInstance from '../api/axios';

export const getAllArtworks = (data: { is_valuated?: string; pageSize?: number; page: number }) => {
  try {
    const response = createAxiosInstance().get(
      `/api/v1/artworks?page=${data.page}&page_size=${data.pageSize}${data.is_valuated ? `&is_valuated=${data.is_valuated}` : ''}`,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const getAllArtists = (data: { searchValue?: string; pageSize?: number; page: number }) => {
  try {
    const response = createAxiosInstance().get(
      `/api/v1/artists?page=${data.page}&page_size=${data.pageSize}${data.searchValue ? `&search=${data.searchValue}` : ''}`,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const addArtistPost = (data: {
  birthYear?: null | number | string;
  country?: string;
  name: string;
  bio?: string;
}) => {
  try {
    const response = createAxiosInstance().post('/api/v1/artists', data);
    return response;
  } catch (error) {
    throw error;
  }
};

export const saveImgFile = async (data: FormData) => {
  try {
    const axiosConfig = {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    };

    const response = await createAxiosInstance().post('/api/v1/artworks', data, axiosConfig);
    return response;
  } catch (error) {
    throw error;
  }
};

export const uploadOwnershipDocument = async (data: { artworkId: string; payload: FormData }) => {
  try {
    const axiosConfig = {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    };

    const response = await createAxiosInstance().post(
      `/api/v1/artworks/${data.artworkId}/ownership-documents`,
      data.payload,
      axiosConfig,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const singleArtworkGet = (id: string) => {
  try {
    const response = createAxiosInstance().get(`/api/v1/artworks/${id}`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const singleArtworkValuationGet = (id: string) => {
  try {
    const response = createAxiosInstance().get(`/api/v1/artworks/${id}/valuation`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const startValuation = ({ isBasic = false, id }: { isBasic?: boolean; id: string }) => {
  try {
    const response = createAxiosInstance().post(
      `/api/v1/artworks/${id}/start-valuation?is_basic=${isBasic}`,
      {},
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const deleteArtwork = (id: string) => {
  try {
    const response = createAxiosInstance().delete(`/api/v1/artworks/${id}`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const getAllApprovedValuations = () => {
  try {
    const response = createAxiosInstance().get(`api/v1/artworks/approved-valuations?page=1&page_size=100`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const setFeedbackPost = ({ valuationId, rating }: { valuationId: string; rating: number }) => {
  try {
    const response = createAxiosInstance().post(`/api/v1/artworks/${valuationId}/rate`, { rating });
    return response;
  } catch (error) {
    throw error;
  }
};
