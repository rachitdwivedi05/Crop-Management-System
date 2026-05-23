import {
  alerts,
  categoryData,
  crops,
  growthData,
  irrigationSchedules,
  products,
  revenueData,
  stats,
  weeklyForecast,
  yieldData,
} from '../data/mockData';
import api from './api';

export const farmService = {
  getDashboard: async () => {
    try {
      const { data } = await api.get('/analytics');
      const totals = data.data.totals;
      return {
        stats: [
          { ...stats[0], value: String(totals.totalCrops) },
          { ...stats[1], value: String(totals.activeCrops) },
          stats[2],
          { ...stats[3], value: `${Math.round(totals.waterUsage / 1000)}k L` },
          { ...stats[4], value: `${totals.cropHealthScore}%` },
          { ...stats[5], value: `Rs. ${(totals.revenue / 100000).toFixed(1)}L` },
        ],
        alerts,
        growthData: data.data.monthlyGrowth,
        yieldData: data.data.yieldData,
        categoryData: data.data.cropCategories,
      };
    } catch {
      return { stats, alerts, growthData, yieldData, categoryData };
    }
  },
  getCrops: async (params = {}) => {
    try {
      const { data } = await api.get('/crops', { params });
      return data.data;
    } catch {
      return { items: crops, pagination: { total: crops.length, page: 1, pages: 1 } };
    }
  },
  createCrop: (payload) => api.post('/crops', payload).then((res) => res.data.data),
  updateCrop: (id, payload) => api.put(`/crops/${id}`, payload).then((res) => res.data.data),
  deleteCrop: (id) => api.delete(`/crops/${id}`).then((res) => res.data),
  getWeather: async () => {
    try {
      const { data } = await api.get('/weather');
      return data.data;
    } catch {
      return { forecast: weeklyForecast };
    }
  },
  uploadDisease: (payload) => api.post('/disease/upload', payload).then((res) => res.data.data),
  getDiseaseHistory: () => api.get('/disease/history').then((res) => res.data.data),
  getIrrigation: () => irrigationSchedules,
  getAnalytics: async () => {
    try {
      const { data } = await api.get('/analytics');
      return data.data;
    } catch {
      return { revenueData, yieldData, categoryData, waterUsageStats: revenueData };
    }
  },
  getProducts: async () => {
    try {
      const { data } = await api.get('/marketplace');
      return data.data.length ? data.data : products;
    } catch {
      return products;
    }
  },
  createProduct: (payload) => api.post('/marketplace', payload).then((res) => res.data.data),
  getAdminUsers: () => api.get('/admin/users').then((res) => res.data.data),
  getAdminAnalytics: () => api.get('/admin/analytics').then((res) => res.data.data),
};
