import createAxiosInstance from '../api/axios';

export const getPaymentOptions = () => {
  try {
    const response = createAxiosInstance().get('/api/v1/billing/credits/options');
    return response;
  } catch (error) {
    throw error;
  }
};

export const buyCredits = (data: {
  custom_credits?: number;
  success_url: string;
  cancel_url: string;
  pack?: number;
}) => {
  try {
    const response = createAxiosInstance().post('/api/v1/billing/credits/purchase', data);
    return response;
  } catch (error) {
    throw error;
  }
};

export const getPaymentMethod = () => {
  try {
    const response = createAxiosInstance().get('/api/v1/billing/payment-methods');
    return response;
  } catch (error) {
    throw error;
  }
};

export const removeCard = (card_id: number) => {
  try {
    const response = createAxiosInstance().delete(`/api/v1/billing/payment-methods/${card_id}`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const addCard = (payment_method_id: string) => {
  try {
    const response = createAxiosInstance().post('/api/v1/billing/payment-methods/attach', {
      payment_method_id,
    });
    return response;
  } catch (error) {
    throw error;
  }
};

export const getBillingHistory = () => {
  try {
    const response = createAxiosInstance().get('/api/v1/billing/history?limit=100');
    return response;
  } catch (error) {
    throw error;
  }
};

export const getTradingPackageOptions = () => {
  try {
    const response = createAxiosInstance().get('/api/v1/billing/subscription/options');
    return response;
  } catch (error) {
    throw error;
  }
};

export const subscribeTradingPackage = (data: {
  success_url: string;
  cancel_url: string;
  plan_id: number;
}) => {
  try {
    const response = createAxiosInstance().post('/api/v1/billing/subscription/create', data);
    return response;
  } catch (error) {
    throw error;
  }
};
