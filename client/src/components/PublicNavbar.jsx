import { Menu } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';

const links = [
  { label: 'Features', to: '/features' },
  { label: 'Marketplace', to: '/marketplace' },
  { label: 'Mandi Prices', to: '/mandi-prices' },
  { label: 'Farmers', to: '/farmers' },
];

export default function PublicNavbar() {
  return (
    <header className="absolute left-0 right-0 top-0 z-30">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-white/90 px-3 py-2 shadow-soft backdrop-blur dark:bg-slate-950/80">
          <Logo />
        </div>
        <nav className="hidden items-center gap-7 rounded-2xl bg-white/90 px-5 py-3 text-sm font-semibold text-slate-700 shadow-soft backdrop-blur dark:bg-slate-950/80 dark:text-slate-200 md:flex">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className="transition hover:text-field-600">
              {link.label}
            </NavLink>
          ))}
          <NavLink to="/login" className="transition hover:text-field-600">Login</NavLink>
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link className="hidden btn-primary sm:inline-flex" to="/signup">Start free</Link>
          <button className="grid h-10 w-10 place-items-center rounded-xl bg-white text-slate-800 shadow-soft dark:bg-slate-900 dark:text-white md:hidden" aria-label="Open menu">
            <Menu size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}
