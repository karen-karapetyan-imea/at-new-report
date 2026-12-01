import createAxiosInstance from '../api/axios';

export const getTrackingsData = () => {
  try {
    const response = createAxiosInstance().get('/api/v1/tracking-sessions?limit=100&offset=0');
    return response;
  } catch (error) {
    throw error;
  }
};

export const isValidNameCheck = (name: string) => {
  try {
    const response = createAxiosInstance().get(`/api/v1/tracking-sessions/check-exists?session_name=${name}`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const createTracking = (data: {
  trackingType: string;
  collectionId: string;
  sessionName: string;
  artworkId: string;
}) => {
  try {
    const response = createAxiosInstance().post('/api/v1/tracking-sessions', data);
    return response;
  } catch (error) {
    throw error;
  }
};

export const deleteTracking = (id: string) => {
  try {
    const response = createAxiosInstance().delete(`/api/v1/tracking-sessions/${id}`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const toggleSessionActive = (id: string) => {
  try {
    const response = createAxiosInstance().patch(`/api/v1/tracking-sessions/${id}/toggle-session-active`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const getSingleTrackingData = (id: string) => {
  try {
    const response = createAxiosInstance().get(`/api/v1/tracking-sessions/${id}`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const getTrackingSessionData = ({
  trackingSessionId,
  artworkId,
}: {
  trackingSessionId: string;
  artworkId: string;
}) => {
  try {
    const response = createAxiosInstance().get(`/api/v1/tracking-sessions/${trackingSessionId}/${artworkId}`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const getPortfolio = () => {
  try {
    const response = createAxiosInstance().get('/api/v1/tracking-sessions/portfolio-overview');
    return response;
  } catch (error) {
    throw error;
  }
};

export const getArtNews = () => {
  try {
    const response = createAxiosInstance().get('/api/v1/tracking-sessions/art-news');
    return response;
  } catch (error) {
    throw error;
  }
};

export const getAcquisitionData = (artworkId: string) => {
  try {
    const response = createAxiosInstance().get(`/api/v1/artworks/${artworkId}/acquisition`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const requestAcquisition = (data: {
  submittedPrice: number;
  requestType: string;
  artworkId: string;
}) => {
  try {
    const response = createAxiosInstance().post(`api/v1/artworks/${data.artworkId}/acquisition-request`, {
      submittedPrice: data.submittedPrice,
      requestType: data.requestType,
    });
    return response;
  } catch (error) {
    throw error;
  }
};

export const requestRecommendationAcquisition = (data: {
  customRecommendationId: null | string;
  trackingArtworkId: string;
  itemKey: null | string;
}) => {
  try {
    const response = createAxiosInstance().post('api/v1/recommendation-requests', data);
    return response;
  } catch (error) {
    throw error;
  }
};

export const getRecommendations = ({ artworkId, refresh }: { artworkId: string; refresh: boolean }) => {
  try {
    const response = createAxiosInstance().get(
      `api/v1/artworks/${artworkId}/recommendations?refresh=${refresh}`,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const getExternalArtwork = (externalArtworkId: number) => {
  try {
    const response = createAxiosInstance().get(`/api/v1/artworks/recommendations/${externalArtworkId}`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const startConversation = (trackingSessionId: string) => {
  try {
    const response = createAxiosInstance().post('/api/v1/chat/start', { trackingSessionId });
    return response;
  } catch (error) {
    throw error;
  }
};

export const getConversation = (conversationId: number) => {
  try {
    const response = createAxiosInstance().get(`/api/v1/chat/messages/${conversationId}?limit=100&offset=0`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const sendMessage = (data: { conversationId: number; message: string }) => {
  try {
    const response = createAxiosInstance().post('/api/v1/chat/message', data);
    return response;
  } catch (error) {
    throw error;
  }
};
