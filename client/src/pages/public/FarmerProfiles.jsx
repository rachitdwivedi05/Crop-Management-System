import { Star } from 'lucide-react';
import EmptyState from '../../components/EmptyState';
import PageHeader from '../../components/PageHeader';

const farmers = [
  { name: 'Rachit Dwivedi', farm: 'Dwivedi Agro Farms', location: 'Uttar Pradesh', crops: 'Wheat, Potato, Tomato', rating: 4.8 },
  { name: 'Punjab Harvest Co.', farm: 'Green Belt Farms', location: 'Punjab', crops: 'Rice, Wheat', rating: 4.7 },
  { name: 'Maharashtra Fresh', farm: 'Sahyadri Produce', location: 'Maharashtra', crops: 'Tomato, Onion', rating: 4.6 },
];

export default function FarmerProfiles() {
  return (
    <main className="page-shell px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <PageHeader eyebrow="Farmer profiles" title="Verified farmer network" description="Discover trusted sellers by location, crop specialization, rating, and verification status." />
        <div className="grid gap-5 md:grid-cols-3">
          {farmers.map((farmer) => (
            <article className="card" key={farmer.name}>
              <div className="flex items-center gap-4">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-field-600 text-xl font-extrabold text-white">{farmer.name[0]}</div>
                <div><h2 className="font-bold">{farmer.name}</h2><p className="text-sm text-slate-500">{farmer.farm}</p></div>
              </div>
              <p className="mt-5 text-sm text-slate-500 dark:text-slate-400">{farmer.location}</p>
              <p className="mt-2 font-semibold">{farmer.crops}</p>
              <p className="mt-4 flex items-center gap-1 text-sm font-bold text-amber-600"><Star size={16} className="fill-amber-400" /> {farmer.rating} verified rating</p>
            </article>
          ))}
        </div>
        {!farmers.length && <EmptyState />}
      </div>
    </main>
  );
}
