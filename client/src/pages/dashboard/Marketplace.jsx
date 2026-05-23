import { SlidersHorizontal } from 'lucide-react';
import { useEffect, useState } from 'react';
import Modal from '../../components/Modal';
import PageHeader from '../../components/PageHeader';
import { products } from '../../data/mockData';
import { farmService } from '../../services/farmService';

export default function Marketplace() {
  const [items, setItems] = useState(products);
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(products[0]);
  const [detailsOpen, setDetailsOpen] = useState(false);

  useEffect(() => {
    farmService.getProducts().then(setItems);
  }, []);

  const filtered = items.filter((product) => {
    if (filter === 'All') return true;
    if (filter === 'Produce') return product.type === 'Sell';
    if (filter === 'Inputs') return product.type === 'Buy';
    return product.name.toLowerCase().includes(filter.toLowerCase()) || product.location.toLowerCase().includes(filter.toLowerCase());
  });

  const openDetails = (product) => {
    setSelected(product);
    setDetailsOpen(true);
  };

  return (
    <>
      <PageHeader eyebrow="Marketplace" title="Farmers marketplace" description="List produce, source farm inputs, and compare nearby opportunities from trusted suppliers." />
      <div className="mb-6 flex flex-wrap gap-3">
        {['All', 'Produce', 'Inputs', 'Equipment', 'Nearby'].map((item) => (
          <button key={item} onClick={() => setFilter(item)} className={`rounded-xl border px-4 py-2 text-sm font-semibold transition hover:border-field-400 hover:text-field-700 dark:hover:text-field-300 ${filter === item ? 'border-field-500 bg-field-50 text-field-700 dark:bg-field-500/10 dark:text-field-200' : 'border-slate-200 bg-white dark:border-white/10 dark:bg-slate-900'}`}>
            {item}
          </button>
        ))}
        <button className="btn-secondary ml-auto"><SlidersHorizontal size={17} /> Filters</button>
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {filtered.map((product) => (
          <article key={`${product.name}-${product.price}`} className="card overflow-hidden p-0">
            <img src={product.image} alt={product.name} className="h-48 w-full object-cover" />
            <div className="p-5">
              <span className="rounded-full bg-field-100 px-3 py-1 text-xs font-bold text-field-700 dark:bg-field-500/15 dark:text-field-200">{product.type}</span>
              <h2 className="mt-4 text-lg font-bold">{product.name}</h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{product.location}</p>
              <p className="mt-4 text-2xl font-extrabold">{product.price}</p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <button className="btn-primary px-3 py-2">{product.type}</button>
                <button className="btn-secondary px-3 py-2" onClick={() => openDetails(product)}>Details</button>
              </div>
            </div>
          </article>
        ))}
        {!filtered.length && (
          <div className="card md:col-span-2 xl:col-span-4">
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">No marketplace items found for this filter.</p>
          </div>
        )}
      </div>
      <Modal open={detailsOpen} title={selected?.name || 'Marketplace item'} onClose={() => setDetailsOpen(false)}>
        <div className="grid gap-5">
          <img src={selected?.image} alt={selected?.name} className="h-64 w-full rounded-2xl object-cover" />
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-950">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">Type</p>
              <p className="mt-2 font-bold">{selected?.type}</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-950">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">Price</p>
              <p className="mt-2 font-bold">{selected?.price}</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-950 sm:col-span-2">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">Location</p>
              <p className="mt-2 font-bold">{selected?.location}</p>
            </div>
          </div>
          <button className="btn-primary" type="button">{selected?.type === 'Sell' ? 'Contact seller' : 'Buy now'}</button>
        </div>
      </Modal>
    </>
  );
}
