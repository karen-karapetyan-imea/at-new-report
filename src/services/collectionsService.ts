import createAxiosInstance from '../api/axios';

export const getCollectionsData = (searchValue?: string) => {
  try {
    const response = createAxiosInstance().get(
      `/api/v1/collections?page=1&page_size=100&name=${searchValue || ''}`,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const createCollection = (data: { description?: null | string; name: string }) => {
  try {
    const response = createAxiosInstance().post('/api/v1/collections', data);
    return response;
  } catch (error) {
    throw error;
  }
};

export const removeCollection = (collectionId: string) => {
  try {
    const response = createAxiosInstance().delete(`/api/v1/collections/${collectionId}`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const editCollection = (data: { description?: null | string; collectionId: string; name: string }) => {
  try {
    const response = createAxiosInstance().put(`/api/v1/collections/${data.collectionId}`, {
      description: data.description,
      name: data.name,
    });
    return response;
  } catch (error) {
    throw error;
  }
};

export const addArtworksToCollection = (data: { collectionId: string; artworks: string[] }) => {
  try {
    const response = createAxiosInstance().post(`/api/v1/collections/${data.collectionId}/artworks`, {
      artworkIds: data.artworks,
    });
    return response;
  } catch (error) {
    throw error;
  }
};

export const getSingleCollection = (id: string) => {
  try {
    const response = createAxiosInstance().get(`/api/v1/collections/${id}`);
    return response;
  } catch (error) {
    throw error;
  }
};
