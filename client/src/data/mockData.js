import {
  Activity,
  BadgeDollarSign,
  CloudRain,
  Droplets,
  Leaf,
  Package,
  ShieldCheck,
  Sprout,
  ThermometerSun,
  TrendingUp,
} from 'lucide-react';

export const stats = [
  { label: 'Total crops', value: '18', change: '+4 this season', icon: Sprout, tone: 'field' },
  { label: 'Active fields', value: '64', change: '1,284 acres', icon: Leaf, tone: 'emerald' },
  { label: 'Weather status', value: '24 C', change: 'Clear for spraying', icon: ThermometerSun, tone: 'amber' },
  { label: 'Water usage', value: '38k L', change: '-12% vs last week', icon: Droplets, tone: 'sky' },
  { label: 'Crop health', value: '92%', change: 'Excellent canopy', icon: ShieldCheck, tone: 'lime' },
  { label: 'Revenue', value: '₹12.3L', change: '+18.4% projected', icon: BadgeDollarSign, tone: 'green' },
];

export const growthData = [
  { month: 'Jan', rice: 32, wheat: 44, corn: 28 },
  { month: 'Feb', rice: 45, wheat: 51, corn: 38 },
  { month: 'Mar', rice: 58, wheat: 57, corn: 46 },
  { month: 'Apr', rice: 70, wheat: 62, corn: 63 },
  { month: 'May', rice: 86, wheat: 72, corn: 78 },
  { month: 'Jun', rice: 94, wheat: 79, corn: 88 },
];

export const yieldData = [
  { month: 'Jan', yield: 18 },
  { month: 'Feb', yield: 26 },
  { month: 'Mar', yield: 31 },
  { month: 'Apr', yield: 38 },
  { month: 'May', yield: 44 },
  { month: 'Jun', yield: 53 },
];

export const categoryData = [
  { name: 'Grains', value: 42 },
  { name: 'Vegetables', value: 28 },
  { name: 'Fruits', value: 18 },
  { name: 'Pulses', value: 12 },
];

export const activities = [
  { title: 'North Valley wheat field irrigated', time: '12 min ago', icon: Droplets },
  { title: 'AI flagged mild leaf rust in plot B7', time: '48 min ago', icon: Activity },
  { title: 'Tomato harvest lot listed in marketplace', time: '2 hr ago', icon: Package },
  { title: 'Rain expected tomorrow evening', time: '4 hr ago', icon: CloudRain },
];

export const alerts = [
  { title: 'Low soil moisture', body: 'Field A3 is below 24%. Schedule drip cycle today.', level: 'High' },
  { title: 'Pest watch', body: 'Increased aphid activity near soybean rows.', level: 'Medium' },
  { title: 'Market price rise', body: 'Organic tomato demand is up 9% this week.', level: 'Info' },
];

export const crops = [
  { id: 1, name: 'Basmati Rice', field: 'North Valley', status: 'Healthy', progress: 78, acreage: 142, harvest: '18 days', image: 'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=900&q=80' },
  { id: 2, name: 'Sweet Corn', field: 'Sunrise Block', status: 'Irrigating', progress: 64, acreage: 86, harvest: '31 days', image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=900&q=80' },
  { id: 3, name: 'Cherry Tomato', field: 'Greenhouse 4', status: 'Harvest Ready', progress: 92, acreage: 18, harvest: '3 days', image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=900&q=80' },
  { id: 4, name: 'Durum Wheat', field: 'West Ridge', status: 'Monitoring', progress: 55, acreage: 120, harvest: '46 days', image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=900&q=80' },
  { id: 5, name: 'Soybean', field: 'River Run', status: 'Healthy', progress: 71, acreage: 94, harvest: '24 days', image: 'https://images.unsplash.com/photo-1631016800696-5ea8801b3c2a?auto=format&fit=crop&w=900&q=80' },
  { id: 6, name: 'Bell Pepper', field: 'Greenhouse 2', status: 'Needs Care', progress: 43, acreage: 12, harvest: '39 days', image: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=900&q=80' },
];

export const weeklyForecast = [
  { day: 'Mon', temp: '25 C', rain: '12%', icon: 'sun' },
  { day: 'Tue', temp: '27 C', rain: '8%', icon: 'sun' },
  { day: 'Wed', temp: '24 C', rain: '48%', icon: 'rain' },
  { day: 'Thu', temp: '22 C', rain: '64%', icon: 'rain' },
  { day: 'Fri', temp: '26 C', rain: '16%', icon: 'cloud' },
  { day: 'Sat', temp: '28 C', rain: '6%', icon: 'sun' },
  { day: 'Sun', temp: '29 C', rain: '10%', icon: 'sun' },
];

export const irrigationSchedules = [
  { field: 'North Valley', crop: 'Basmati Rice', time: '06:30 AM', duration: '45 min', moisture: 31 },
  { field: 'Sunrise Block', crop: 'Sweet Corn', time: '08:15 AM', duration: '30 min', moisture: 42 },
  { field: 'Greenhouse 4', crop: 'Cherry Tomato', time: '05:45 PM', duration: '22 min', moisture: 58 },
  { field: 'West Ridge', crop: 'Durum Wheat', time: 'Paused', duration: 'Rain hold', moisture: 67 },
];

export const revenueData = [
  { month: 'Jan', revenue: 62, expense: 41, profit: 21 },
  { month: 'Feb', revenue: 74, expense: 44, profit: 30 },
  { month: 'Mar', revenue: 88, expense: 49, profit: 39 },
  { month: 'Apr', revenue: 97, expense: 53, profit: 44 },
  { month: 'May', revenue: 126, expense: 66, profit: 60 },
  { month: 'Jun', revenue: 148, expense: 71, profit: 77 },
];

export const products = [
  { name: 'Organic Tomato Crates', type: 'Sell', price: '₹1,500 / crate', location: 'Greenhouse 4', image: 'https://images.unsplash.com/photo-1561136594-7f68413baa99?auto=format&fit=crop&w=900&q=80' },
  { name: 'Drip Irrigation Kit', type: 'Buy', price: '₹19,900', location: 'AgriSupply Pro', image: 'https://images.unsplash.com/photo-1581092160607-ee22731c41ef?auto=format&fit=crop&w=900&q=80' },
  { name: 'Premium Wheat Seeds', type: 'Buy', price: '₹2,990 / bag', location: 'SeedWorks', image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=900&q=80' },
  { name: 'Basmati Rice Lot', type: 'Sell', price: '₹5,650 / quintal', location: 'North Valley', image: 'https://images.unsplash.com/photo-1516684732162-798a0062be99?auto=format&fit=crop&w=900&q=80' },
];

export const testimonials = [
  { name: 'Maya Srinivasan', role: 'Farm Operations Lead', quote: 'AgroPulse gave our agronomy team one place to see water, disease risk, yield, and market signals without spreadsheet chaos.' },
  { name: 'Arjun Mehta', role: 'Cooperative Director', quote: 'The dashboard feels premium but practical. Our field supervisors adopted it in the first week.' },
  { name: 'Nisha Rao', role: 'Smart Farming Consultant', quote: 'The crop health workflow is exactly what modern farms need: fast, visual, and decision-ready.' },
];

export const profile = {
  name: 'Rachit Dwivedi',
  role: 'Full Stack Developer',
  email: 'rachitdwivedi05@gmail.com',
  phone: '+91 7518141142',
  location: 'India',
  avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&q=80',
};
