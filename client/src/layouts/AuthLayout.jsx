import { Link } from 'react-router-dom';
import Logo from '../components/Logo';
import ThemeToggle from '../components/ThemeToggle';

export default function AuthLayout({ title, subtitle, children }) {
  return (
    <main className="page-shell grid min-h-screen lg:grid-cols-[1.08fr_0.92fr]">
      <section className="auth-image relative hidden overflow-hidden p-10 text-white lg:block">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(190,242,100,0.24),transparent_34%)]" />
        <div className="relative z-10 flex h-full flex-col justify-between">
          <Logo />
          <div className="max-w-xl">
            <p className="mb-4 inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur">AgroPulse - Smart Crop Management System</p>
            <h1 className="text-5xl font-extrabold leading-tight tracking-tight">Run healthier fields with clearer decisions.</h1>
            <p className="mt-5 text-lg leading-8 text-white/80">Monitor crops, water, disease risk, weather, revenue, and marketplace activity from one premium workspace.</p>
          </div>
          <div className="grid grid-cols-3 gap-3 text-sm">
            {['92% health', '18 crops', '₹12.3L forecast'].map((item) => (
              <div key={item} className="rounded-2xl border border-white/15 bg-white/12 p-4 backdrop-blur">{item}</div>
            ))}
          </div>
        </div>
      </section>
      <section className="flex min-h-screen items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center justify-between">
            <Logo />
            <ThemeToggle />
          </div>
          <div className="card p-7 sm:p-8">
            <h1 className="text-3xl font-extrabold tracking-tight">{title}</h1>
            <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{subtitle}</p>
            <div className="mt-7">{children}</div>
          </div>
          <Link to="/" className="mt-6 block text-center text-sm font-semibold text-field-600 dark:text-field-300">Back to landing page</Link>
        </div>
      </section>
    </main>
  );
}
