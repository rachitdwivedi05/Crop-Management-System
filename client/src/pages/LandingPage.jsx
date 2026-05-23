import { motion } from 'framer-motion';
import { ArrowRight, BarChart3, BrainCircuit, CloudSun, Droplets, Leaf, ShieldCheck, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import PublicNavbar from '../components/PublicNavbar';
import { testimonials } from '../data/mockData';
import GrowthLineChart from '../charts/GrowthLineChart';
import YieldBarChart from '../charts/YieldBarChart';
import { growthData, yieldData } from '../data/mockData';

const features = [
  { title: 'AI crop monitoring', body: 'Detect crop stress, disease risk, and canopy performance before small problems become yield loss.', icon: BrainCircuit },
  { title: 'Irrigation intelligence', body: 'Plan water schedules from soil moisture, weather, and crop-stage signals.', icon: Droplets },
  { title: 'Weather-aware actions', body: 'Turn changing forecasts into field recommendations your team can trust.', icon: CloudSun },
  { title: 'Revenue visibility', body: 'Connect production, expenses, yield forecasts, and marketplace activity.', icon: BarChart3 },
];

export default function LandingPage() {
  return (
    <main className="page-shell">
      <PublicNavbar />
      <section className="hero-image relative flex min-h-[92vh] items-end overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_22%,rgba(250,204,21,0.24),transparent_30%)]" />
        <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-10 px-4 pb-14 pt-32 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl text-white">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur">
              <Sparkles size={16} /> Smart farming command center
            </span>
            <h1 className="mt-6 text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">AgroPulse</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/82 sm:text-xl">A premium crop management system for modern farms: crops, irrigation, weather, disease detection, analytics, and marketplace operations in one responsive dashboard.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/signup" className="btn-primary">Start free <ArrowRight size={18} /></Link>
              <Link to="/dashboard" className="btn-secondary bg-white/90">View dashboard</Link>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="glass-panel hidden rounded-3xl p-4 lg:block">
            <div className="grid gap-4">
              <div className="grid grid-cols-3 gap-3">
                {['92% Health', '38k L Water', '₹12.3L Revenue'].map((item) => (
                  <div key={item} className="rounded-2xl bg-white p-4 text-sm font-bold text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white">{item}</div>
                ))}
              </div>
              <GrowthLineChart data={growthData} />
            </div>
          </motion.div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-field-600 dark:text-field-300">Features</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Built for daily farm decisions.</h2>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {features.map(({ title, body, icon: Icon }) => (
            <motion.article key={title} whileHover={{ y: -5 }} className="card">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-field-100 text-field-700 dark:bg-field-500/15 dark:text-field-200"><Icon /></span>
              <h3 className="mt-5 text-lg font-bold">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{body}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="preview" className="bg-white py-20 dark:bg-slate-900/45">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-field-600 dark:text-field-300">Preview</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Analytics that feel alive.</h2>
            </div>
            <div className="flex gap-2 text-sm font-semibold text-slate-500 dark:text-slate-400">
              <Leaf size={18} className="text-field-500" /> Live farm telemetry
            </div>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            <GrowthLineChart data={growthData} />
            <YieldBarChart data={yieldData} />
          </div>
        </div>
      </section>

      <section id="testimonials" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((item) => (
            <article key={item.name} className="card">
              <ShieldCheck className="text-field-600" />
              <p className="mt-5 text-base leading-7 text-slate-700 dark:text-slate-200">"{item.quote}"</p>
              <div className="mt-6">
                <p className="font-bold">{item.name}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">{item.role}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white px-4 py-10 dark:border-white/10 dark:bg-slate-950 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-slate-500 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 AgroPulse - Smart Crop Management System. Modern crop intelligence for growing teams.</p>
          <div className="flex gap-5 font-semibold">
            <a href="#features">Features</a>
            <Link to="/login">Login</Link>
            <Link to="/dashboard">Dashboard</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
