import { Navigate, Route, Routes } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import ForgotPassword from './pages/auth/ForgotPassword';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import LandingPage from './pages/LandingPage';
import Analytics from './pages/dashboard/Analytics';
import Crops from './pages/dashboard/Crops';
import Dashboard from './pages/dashboard/Dashboard';
import DiseaseDetection from './pages/dashboard/DiseaseDetection';
import Irrigation from './pages/dashboard/Irrigation';
import Marketplace from './pages/dashboard/Marketplace';
import Settings from './pages/dashboard/Settings';
import Weather from './pages/dashboard/Weather';
import AdminPanel from './pages/dashboard/AdminPanel';
import ProtectedRoute from './components/ProtectedRoute';
import { Toaster } from 'react-hot-toast';
import MarketplacePublic from './pages/public/MarketplacePublic';
import MandiPrices from './pages/public/MandiPrices';
import FarmerProfiles from './pages/public/FarmerProfiles';
import { AboutPage, ContactPage, FeaturesPage } from './pages/public/StaticPages';
import FarmerDashboard from './pages/dashboard/FarmerDashboard';
import BuyerDashboard from './pages/dashboard/BuyerDashboard';
import Messages from './pages/dashboard/Messages';
import WalletPage from './pages/dashboard/WalletPage';
import RoleHome from './components/RoleHome';

export default function App() {
  return (
    <>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/marketplace" element={<MarketplacePublic />} />
        <Route path="/mandi-prices" element={<MandiPrices />} />
        <Route path="/farmers" element={<FarmerProfiles />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<RoleHome />} />
            <Route path="crops" element={<Crops />} />
            <Route path="farmer" element={<FarmerDashboard />} />
            <Route path="buyer" element={<BuyerDashboard />} />
            <Route path="irrigation" element={<Irrigation />} />
            <Route path="weather" element={<Weather />} />
            <Route path="disease-detection" element={<DiseaseDetection />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="marketplace" element={<Marketplace />} />
            <Route path="messages" element={<Messages />} />
            <Route path="wallet" element={<WalletPage />} />
            <Route path="wishlist" element={<MarketplacePublic />} />
            <Route path="settings" element={<Settings />} />
            <Route element={<ProtectedRoute adminOnly />}>
              <Route path="admin" element={<AdminPanel />} />
            </Route>
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
