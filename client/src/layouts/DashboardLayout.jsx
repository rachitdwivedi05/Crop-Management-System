import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Bell, ChartNoAxesCombined, CloudSun, Droplets, Heart, LayoutDashboard, Leaf, LogOut, Menu, MessageCircle, PackageCheck, Search, Settings, ShoppingBasket, ShieldAlert, Sprout, Users, Wallet, X } from 'lucide-react';
import { useState } from 'react';
import Logo from '../components/Logo';
import ThemeToggle from '../components/ThemeToggle';
import { profile } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import { assetUrl } from '../utils/assetUrl';

const roleMenus = {
  admin: [
    { label: 'Admin Overview', to: '/dashboard/admin', icon: Users },
    { label: 'Users & Farmers', to: '/dashboard/admin', icon: ShieldAlert },
    { label: 'Listings Moderation', to: '/dashboard/marketplace', icon: ShoppingBasket },
    { label: 'Platform Analytics', to: '/dashboard/analytics', icon: ChartNoAxesCombined },
    { label: 'Disputes & Messages', to: '/dashboard/messages', icon: MessageCircle },
    { label: 'Settings', to: '/dashboard/settings', icon: Settings },
  ],
  farmer: [
    { label: 'Farmer Overview', to: '/dashboard/farmer', icon: Sprout },
    { label: 'My Listings', to: '/dashboard/crops', icon: Leaf },
    { label: 'Orders', to: '/dashboard/farmer', icon: PackageCheck },
    { label: 'Mandi Prices', to: '/mandi-prices', icon: ChartNoAxesCombined },
    { label: 'Irrigation', to: '/dashboard/irrigation', icon: Droplets },
    { label: 'Weather', to: '/dashboard/weather', icon: CloudSun },
    { label: 'Disease Detection', to: '/dashboard/disease-detection', icon: ShieldAlert },
    { label: 'Messages', to: '/dashboard/messages', icon: MessageCircle },
    { label: 'Wallet', to: '/dashboard/wallet', icon: Wallet },
    { label: 'Settings', to: '/dashboard/settings', icon: Settings },
  ],
  buyer: [
    { label: 'Buyer Overview', to: '/dashboard/buyer', icon: PackageCheck },
    { label: 'Browse Marketplace', to: '/marketplace', icon: ShoppingBasket },
    { label: 'My Orders', to: '/dashboard/buyer', icon: LayoutDashboard },
    { label: 'Wishlist', to: '/dashboard/wishlist', icon: Heart },
    { label: 'Mandi Prices', to: '/mandi-prices', icon: ChartNoAxesCombined },
    { label: 'Messages', to: '/dashboard/messages', icon: MessageCircle },
    { label: 'Settings', to: '/dashboard/settings', icon: Settings },
  ],
};

function normalizeRole(role) {
  if (role === 'admin' || role === 'buyer' || role === 'farmer') return role;
  return 'farmer';
}

function Sidebar({ open, onClose }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const role = normalizeRole(user?.role);
  const items = roleMenus[role];

  const handleLogout = async () => {
    await logout();
    onClose();
    navigate('/login');
  };

  return (
    <>
      <div className={`fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-sm lg:hidden ${open ? 'block' : 'hidden'}`} onClick={onClose} />
      <aside className={`fixed bottom-0 left-0 top-0 z-50 w-72 border-r border-slate-200 bg-white p-5 transition-transform duration-300 dark:border-white/10 dark:bg-slate-950 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between">
          <Logo />
          <button className="grid h-9 w-9 place-items-center rounded-xl hover:bg-slate-100 dark:hover:bg-slate-900 lg:hidden" onClick={onClose} aria-label="Close navigation">
            <X size={18} />
          </button>
        </div>
        <nav className="mt-8 space-y-2">
          {items.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/dashboard'}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-field-600 text-white shadow-glow'
                    : 'text-slate-600 hover:bg-field-50 hover:text-field-700 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white'
                }`
              }
            >
              <Icon size={19} />
              {label}
            </NavLink>
          ))}
        </nav>
        <button
          type="button"
          onClick={handleLogout}
          className="mt-4 flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-rose-600 transition hover:bg-rose-50 dark:text-rose-300 dark:hover:bg-rose-500/10"
        >
          <LogOut size={19} />
          Logout
        </button>
        <div className="mt-8 rounded-3xl bg-field-950 p-5 text-white">
          <Sprout className="mb-4 text-harvest-300" />
          <p className="text-sm font-bold">{role === 'admin' ? 'Platform control active' : role === 'buyer' ? 'Procurement mode active' : 'Smart advisory active'}</p>
          <p className="mt-2 text-xs leading-5 text-white/70">{role === 'admin' ? 'Moderate users, listings, orders, and analytics.' : role === 'buyer' ? 'Track orders, saved lots, and farmer messages.' : 'Three recommendations are ready for your fields today.'}</p>
        </div>
      </aside>
    </>
  );
}

export default function DashboardLayout() {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();
  const activeProfile = user || profile;

  return (
    <div className="page-shell lg:grid lg:grid-cols-[18rem_1fr]">
      <Sidebar open={open} onClose={() => setOpen(false)} />
      <main className="min-w-0">
        <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-slate-50/90 px-4 py-4 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/85 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button className="grid h-10 w-10 place-items-center rounded-xl bg-white shadow-soft dark:bg-slate-900 lg:hidden" onClick={() => setOpen(true)} aria-label="Open navigation">
                <Menu size={20} />
              </button>
              <div className="hidden items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-2 dark:border-white/10 dark:bg-slate-900 md:flex">
                <Search size={17} className="text-slate-400" />
                <input className="w-72 bg-transparent text-sm outline-none placeholder:text-slate-400" placeholder="Search crops, fields, reports..." />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="relative grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-700 dark:border-white/10 dark:bg-slate-900 dark:text-slate-200" aria-label="Notifications">
                <Bell size={18} />
                <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-harvest-500 ring-2 ring-white dark:ring-slate-900" />
              </button>
              <ThemeToggle />
              <div className="hidden items-center gap-3 sm:flex">
                <img className="h-10 w-10 rounded-2xl object-cover" alt="User avatar" src={assetUrl(activeProfile.avatar, profile.avatar)} />
                <div>
                  <p className="text-sm font-bold">{activeProfile.name || profile.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{activeProfile.role || profile.role}</p>
                </div>
              </div>
            </div>
          </div>
        </header>
        <div className="px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
