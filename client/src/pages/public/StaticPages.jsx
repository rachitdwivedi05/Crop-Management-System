import { Mail, MapPin, Phone, ShieldCheck, Truck, Wallet } from 'lucide-react';
import PageHeader from '../../components/PageHeader';

export function FeaturesPage() {
  const features = [
    ['Verified supply', 'Farmer KYC, listing moderation, and transparent quality grades.', ShieldCheck],
    ['Trade workflows', 'Orders, chat, wallet, notifications, and future payment/logistics hooks.', Wallet],
    ['Market intelligence', 'Mandi trends, rising/falling crops, and price-aware selling decisions.', Truck],
  ];
  return (
    <main className="page-shell px-4 py-8 sm:px-6 lg:px-8"><div className="mx-auto max-w-7xl"><PageHeader eyebrow="Features" title="Built for serious agri-commerce" description="Everything needed to move from crop listing to fulfilled order." /><div className="grid gap-5 md:grid-cols-3">{features.map(([title, body, Icon]) => <article className="card" key={title}><Icon className="text-field-600" /><h2 className="mt-4 text-xl font-bold">{title}</h2><p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{body}</p></article>)}</div></div></main>
  );
}

export function AboutPage() {
  return <main className="page-shell px-4 py-8 sm:px-6 lg:px-8"><div className="mx-auto max-w-5xl"><PageHeader eyebrow="About" title="AgroPulse connects Indian farmers with better markets" description="A SaaS-grade agri marketplace designed for farmers, traders, buyers, and platform operators. Built with scalable MERN architecture and future-ready modules for logistics, payments, AI recommendations, and analytics." /><section className="card"><p className="text-lg leading-8 text-slate-600 dark:text-slate-300">Our product vision is to reduce market opacity, improve farmer income, and give buyers reliable access to verified supply. The platform is structured around inventory, mandi intelligence, trust, communication, and fulfilment workflows.</p></section></div></main>;
}

export function ContactPage() {
  return <main className="page-shell px-4 py-8 sm:px-6 lg:px-8"><div className="mx-auto max-w-5xl"><PageHeader eyebrow="Contact" title="Talk to AgroPulse" description="For pilots, partnerships, mandi integrations, and buyer onboarding." /><section className="grid gap-5 md:grid-cols-3">{[[Mail, 'Email', 'rachitdwivedi05@gmail.com'], [Phone, 'Phone', '+91 7518141142'], [MapPin, 'Location', 'India']].map(([Icon, label, value]) => <div className="card" key={label}><Icon className="text-field-600" /><p className="mt-4 text-sm text-slate-500">{label}</p><p className="mt-1 font-bold">{value}</p></div>)}</section></div></main>;
}
