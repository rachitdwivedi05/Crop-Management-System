export const mandiRows = [
  { crop: 'Tomato', state: 'Maharashtra', market: 'Pune', modalPrice: 2400, minPrice: 1800, maxPrice: 3100, change: 12.4 },
  { crop: 'Onion', state: 'Maharashtra', market: 'Lasalgaon', modalPrice: 2100, minPrice: 1600, maxPrice: 2800, change: 8.1 },
  { crop: 'Wheat', state: 'Uttar Pradesh', market: 'Kanpur', modalPrice: 2480, minPrice: 2300, maxPrice: 2700, change: 5.7 },
  { crop: 'Rice', state: 'Punjab', market: 'Ludhiana', modalPrice: 3450, minPrice: 3100, maxPrice: 3800, change: -3.2 },
  { crop: 'Potato', state: 'Uttar Pradesh', market: 'Agra', modalPrice: 1250, minPrice: 900, maxPrice: 1700, change: -6.2 },
];

export const featuredListings = [
  {
    id: 'tomato-premium',
    title: 'Premium Hybrid Tomatoes',
    cropName: 'Tomato',
    farmer: 'Rachit Farms',
    location: 'Pune, Maharashtra',
    quantity: 120,
    unit: 'crate',
    pricePerUnit: 1500,
    grade: 'A+',
    image: 'https://images.unsplash.com/photo-1561136594-7f68413baa99?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'wheat-lot',
    title: 'Clean Wheat Lot',
    cropName: 'Wheat',
    farmer: 'Dwivedi Agro',
    location: 'Kanpur, Uttar Pradesh',
    quantity: 80,
    unit: 'quintal',
    pricePerUnit: 2480,
    grade: 'A',
    image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'basmati-rice',
    title: 'Aged Basmati Rice',
    cropName: 'Rice',
    farmer: 'Punjab Harvest Co.',
    location: 'Ludhiana, Punjab',
    quantity: 45,
    unit: 'quintal',
    pricePerUnit: 5650,
    grade: 'A+',
    image: 'https://images.unsplash.com/photo-1516684732162-798a0062be99?auto=format&fit=crop&w=900&q=80',
  },
];

export const orderRows = [
  { id: 'ORD-1048', product: 'Premium Hybrid Tomatoes', buyer: 'Ninjacart Retail', amount: 180000, status: 'accepted', date: '23 May 2026' },
  { id: 'ORD-1047', product: 'Clean Wheat Lot', buyer: 'Sharma Traders', amount: 198400, status: 'placed', date: '22 May 2026' },
  { id: 'ORD-1046', product: 'Aged Basmati Rice', buyer: 'Metro Foods', amount: 254250, status: 'delivered', date: '21 May 2026' },
];

export const chatRows = [
  { name: 'Ninjacart Retail', message: 'Can you dispatch 40 crates tomorrow morning?', time: '11:24 AM', unread: 2 },
  { name: 'Sharma Traders', message: 'Please confirm wheat moisture percentage.', time: '09:18 AM', unread: 0 },
  { name: 'Metro Foods', message: 'Payment receipt uploaded.', time: 'Yesterday', unread: 0 },
];

export const platformMetrics = [
  { label: 'GMV this month', value: 'Rs. 48.7L', change: '+22.8%' },
  { label: 'Verified farmers', value: '1,284', change: '+86' },
  { label: 'Active listings', value: '3,912', change: '+14.2%' },
  { label: 'Orders fulfilled', value: '8,430', change: '96.4% SLA' },
];
