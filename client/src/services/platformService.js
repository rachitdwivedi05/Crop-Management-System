import api from './api';
import { featuredListings, mandiRows, orderRows, chatRows, platformMetrics } from '../data/platformData';

export const platformService = {
  getProducts: async (params = {}) => {
    try {
      const { data } = await api.get('/products', { params });
      return data.data;
    } catch {
      return { items: featuredListings, pagination: { total: featuredListings.length, page: 1, pages: 1 } };
    }
  },
  createProduct: (payload) => api.post('/products', payload).then((res) => res.data.data),
  getMandiPrices: async (params = {}) => {
    try {
      const { data } = await api.get('/mandi/prices', { params });
      return data.data;
    } catch {
      return {
        prices: mandiRows,
        trends: {
          rising: mandiRows.filter((item) => item.change > 0),
          falling: mandiRows.filter((item) => item.change < 0),
          chart: mandiRows.map((item) => ({ day: item.crop, modalPrice: item.modalPrice, arrivals: 100 })),
        },
      };
    }
  },
  placeOrder: (payload) => api.post('/orders', payload).then((res) => res.data.data),
  getOrders: async () => {
    try {
      const { data } = await api.get('/orders');
      return data.data;
    } catch {
      return orderRows;
    }
  },
  getChats: async () => {
    try {
      const { data } = await api.get('/chats');
      return data.data;
    } catch {
      return chatRows;
    }
  },
  getPlatformMetrics: () => platformMetrics,
};
