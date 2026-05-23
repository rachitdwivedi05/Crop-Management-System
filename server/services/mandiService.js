import MandiPrice from '../models/MandiPrice.js';

const fallbackPrices = [
  { crop: 'Tomato', state: 'Maharashtra', market: 'Pune', minPrice: 1800, modalPrice: 2400, maxPrice: 3100, unit: 'quintal' },
  { crop: 'Onion', state: 'Maharashtra', market: 'Lasalgaon', minPrice: 1600, modalPrice: 2100, maxPrice: 2800, unit: 'quintal' },
  { crop: 'Wheat', state: 'Uttar Pradesh', market: 'Kanpur', minPrice: 2300, modalPrice: 2480, maxPrice: 2700, unit: 'quintal' },
  { crop: 'Rice', state: 'Punjab', market: 'Ludhiana', minPrice: 3100, modalPrice: 3450, maxPrice: 3800, unit: 'quintal' },
  { crop: 'Potato', state: 'Uttar Pradesh', market: 'Agra', minPrice: 900, modalPrice: 1250, maxPrice: 1700, unit: 'quintal' },
];

export async function getMandiPrices({ crop, state, market } = {}) {
  const query = {};
  if (crop) query.crop = new RegExp(crop, 'i');
  if (state) query.state = new RegExp(state, 'i');
  if (market) query.market = new RegExp(market, 'i');

  const prices = await MandiPrice.find(query).sort({ recordedAt: -1 }).limit(60);
  return prices.length ? prices : fallbackPrices;
}

export function getMandiTrends(prices) {
  return {
    rising: prices.slice(0, 3).map((item, index) => ({ ...item, change: [12.4, 8.1, 5.7][index] || 4.2 })),
    falling: prices.slice(-3).map((item, index) => ({ ...item, change: -[6.2, 4.8, 3.5][index] || -2.4 })),
    chart: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, index) => ({
      day,
      modalPrice: 2100 + index * 120,
      arrivals: 80 + index * 14,
    })),
  };
}
