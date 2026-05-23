import { Eye, Filter, Plus, Search, ShoppingBasket } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import Modal from '../../components/Modal';
import PageHeader from '../../components/PageHeader';
import ProgressBar from '../../components/ProgressBar';
import StatusBadge from '../../components/StatusBadge';
import { crops } from '../../data/mockData';
import { farmService } from '../../services/farmService';

function mapCrop(crop) {
  return {
    id: crop._id || crop.id,
    name: crop.cropName || crop.name,
    cropType: crop.cropType || crop.type || 'Grains',
    field: crop.field || 'Primary Field',
    status: crop.status || crop.diseaseStatus || 'Healthy',
    progress: crop.progress || 0,
    acreage: crop.acreage || 0,
    harvest: crop.harvestDate ? new Date(crop.harvestDate).toLocaleDateString() : crop.harvest,
    image: crop.cropImage || crop.image || crops[0].image,
    expectedYield: crop.expectedYield || 0,
    diseaseStatus: crop.diseaseStatus || 'Healthy',
    irrigationStatus: crop.irrigationStatus || 'Scheduled',
    fertilizerUsed: crop.fertilizerUsed || 'Organic mix',
    raw: crop,
  };
}

export default function Crops() {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('All');
  const [type, setType] = useState('All');
  const [open, setOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [sellOpen, setSellOpen] = useState(false);
  const [selected, setSelected] = useState(mapCrop(crops[0]));
  const [items, setItems] = useState(crops.map(mapCrop));
  const [form, setForm] = useState({ cropName: '', cropType: 'Vegetables', field: '', acreage: '', expectedYield: '', sowingDate: '', harvestDate: '' });
  const [sellForm, setSellForm] = useState({ price: '', quantity: '' });

  const loadCrops = async () => {
    const data = await farmService.getCrops({ search: query, status });
    const mapped = data.items.map(mapCrop);
    setItems(mapped);
    setSelected((current) => mapped.find((crop) => crop.id === current?.id) || mapped[0] || mapCrop(crops[0]));
  };

  useEffect(() => {
    loadCrops();
  }, [query, status]);

  const cropTypes = useMemo(() => ['All', ...new Set(items.map((crop) => crop.cropType).filter(Boolean))], [items]);

  const filtered = useMemo(() => items.filter((crop) => {
    const matchesQuery = `${crop.name} ${crop.field} ${crop.cropType}`.toLowerCase().includes(query.toLowerCase());
    const matchesStatus = status === 'All' || crop.status === status;
    const matchesType = type === 'All' || crop.cropType === type;
    return matchesQuery && matchesStatus && matchesType;
  }), [items, query, status, type]);

  const createCrop = async () => {
    try {
      await farmService.createCrop({
        ...form,
        cropName: form.cropName || 'New Crop',
        cropType: form.cropType || 'Vegetables',
        sowingDate: form.sowingDate || new Date().toISOString(),
        harvestDate: form.harvestDate || new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString(),
        acreage: Number(form.acreage) || 0,
        expectedYield: Number(form.expectedYield) || 0,
        progress: 12,
      });
      toast.success('Crop added');
      setOpen(false);
      setForm({ cropName: '', cropType: 'Vegetables', field: '', acreage: '', expectedYield: '', sowingDate: '', harvestDate: '' });
      await loadCrops();
    } catch (error) {
      toast.error(error.message);
    }
  };

  const openDetails = (crop) => {
    setSelected(crop);
    setDetailsOpen(true);
  };

  const openSell = (crop = selected) => {
    setSelected(crop);
    setSellForm({ price: '', quantity: crop.expectedYield ? `${crop.expectedYield} kg` : '' });
    setSellOpen(true);
  };

  const listCropForSale = async () => {
    if (!sellForm.price.trim()) {
      toast.error('Selling price is required');
      return;
    }

    try {
      await farmService.createProduct({
        name: selected.name,
        type: 'Sell',
        price: sellForm.quantity ? `${sellForm.price} | ${sellForm.quantity}` : sellForm.price,
        location: selected.field,
        image: selected.image,
      });
      toast.success('Crop listed in marketplace');
      setSellOpen(false);
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Crop Management"
        title="Manage crops and field progress"
        description="Search crops, review stage progress, inspect field details, and register new crop cycles."
        action={<button className="btn-primary" onClick={() => setOpen(true)}><Plus size={18} /> Add crop</button>}
      />
      <div className="mb-6 grid gap-3 md:grid-cols-[1fr_220px_220px]">
        <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-slate-900">
          <Search size={18} className="text-slate-400" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} className="w-full bg-transparent text-sm outline-none" placeholder="Search crop, type, or field" />
        </label>
        <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-slate-900">
          <Filter size={18} className="text-slate-400" />
          <select value={status} onChange={(event) => setStatus(event.target.value)} className="w-full bg-transparent text-sm outline-none">
            {['All', 'Healthy', 'Irrigating', 'Harvest Ready', 'Monitoring', 'Needs Care'].map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-slate-900">
          <Filter size={18} className="text-slate-400" />
          <select value={type} onChange={(event) => setType(event.target.value)} className="w-full bg-transparent text-sm outline-none">
            {cropTypes.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((crop) => (
          <article key={crop.id} className="card overflow-hidden p-0">
            <img className="h-44 w-full object-cover" src={crop.image} alt={crop.name} />
            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold">{crop.name}</h2>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{crop.field} | {crop.acreage} acres</p>
                  <p className="mt-1 text-xs font-semibold text-field-600 dark:text-field-300">{crop.cropType}</p>
                </div>
                <StatusBadge status={crop.status} />
              </div>
              <div className="mt-5"><ProgressBar value={crop.progress} label="Growth progress" /></div>
              <div className="mt-5 flex items-center justify-between text-sm">
                <span className="font-semibold text-slate-500 dark:text-slate-400">Harvest: {crop.harvest}</span>
                <div className="flex items-center gap-3">
                  <button className="font-bold text-field-600 dark:text-field-300" onClick={() => openDetails(crop)}>Details</button>
                  <button className="font-bold text-amber-600 dark:text-amber-300" onClick={() => openSell(crop)}>Sell</button>
                </div>
              </div>
            </div>
          </article>
        ))}
        {!filtered.length && (
          <div className="card md:col-span-2 xl:col-span-3">
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">No crops found. Add a crop or change filters.</p>
          </div>
        )}
      </div>
      <section className="mt-6 card">
        <h2 className="text-lg font-bold">Crop details</h2>
        <div className="mt-4 grid gap-5 md:grid-cols-[240px_1fr]">
          <img src={selected.image} alt={selected.name} className="h-56 w-full rounded-2xl object-cover" />
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-2xl font-extrabold">{selected.name}</h3>
              <StatusBadge status={selected.status} />
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">Field {selected.field} is tracking at {selected.progress}% with harvest window {selected.harvest}.</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {[`Type: ${selected.cropType}`, `Yield: ${selected.expectedYield} kg`, `Disease: ${selected.diseaseStatus}`].map((item) => (
                <div key={item} className="rounded-2xl bg-slate-50 p-4 text-sm font-semibold dark:bg-slate-950">{item}</div>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <button className="btn-secondary" type="button" onClick={() => setDetailsOpen(true)}><Eye size={18} /> View details</button>
              <button className="btn-primary" type="button" onClick={() => openSell(selected)}><ShoppingBasket size={18} /> Sell crop</button>
            </div>
          </div>
        </div>
      </section>
      <Modal open={open} title="Add crop cycle" onClose={() => setOpen(false)}>
        <form className="grid gap-4">
          <input className="input" placeholder="Crop name" value={form.cropName} onChange={(event) => setForm({ ...form, cropName: event.target.value })} />
          <select className="input" value={form.cropType} onChange={(event) => setForm({ ...form, cropType: event.target.value })}>
            {['Vegetables', 'Grains', 'Fruits', 'Pulses', 'Oilseeds', 'Spices'].map((item) => <option key={item}>{item}</option>)}
          </select>
          <input className="input" placeholder="Field name" value={form.field} onChange={(event) => setForm({ ...form, field: event.target.value })} />
          <div className="grid gap-4 sm:grid-cols-2">
            <input className="input" placeholder="Acreage" value={form.acreage} onChange={(event) => setForm({ ...form, acreage: event.target.value })} />
            <input className="input" placeholder="Expected yield in kg" value={form.expectedYield} onChange={(event) => setForm({ ...form, expectedYield: event.target.value })} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <input className="input" type="date" value={form.sowingDate} onChange={(event) => setForm({ ...form, sowingDate: event.target.value })} />
            <input className="input" type="date" value={form.harvestDate} onChange={(event) => setForm({ ...form, harvestDate: event.target.value })} />
          </div>
          <button className="btn-primary" type="button" onClick={createCrop}>Save crop</button>
        </form>
      </Modal>
      <Modal open={detailsOpen} title={`${selected.name} details`} onClose={() => setDetailsOpen(false)}>
        <div className="grid gap-5">
          <img src={selected.image} alt={selected.name} className="h-64 w-full rounded-2xl object-cover" />
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ['Crop type', selected.cropType],
              ['Field', selected.field],
              ['Acreage', `${selected.acreage} acres`],
              ['Growth', `${selected.progress}%`],
              ['Harvest date', selected.harvest],
              ['Disease status', selected.diseaseStatus],
              ['Expected yield', `${selected.expectedYield} kg`],
              ['Irrigation', selected.irrigationStatus],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-950">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">{label}</p>
                <p className="mt-2 font-bold">{value}</p>
              </div>
            ))}
          </div>
          <button className="btn-primary" type="button" onClick={() => openSell(selected)}><ShoppingBasket size={18} /> Sell this crop</button>
        </div>
      </Modal>
      <Modal open={sellOpen} title={`Sell ${selected.name}`} onClose={() => setSellOpen(false)}>
        <form className="grid gap-4">
          <input className="input" value={selected.name} readOnly />
          <input className="input" placeholder="Selling price, e.g. Rs. 2400 / quintal" value={sellForm.price} onChange={(event) => setSellForm({ ...sellForm, price: event.target.value })} />
          <input className="input" placeholder="Quantity, e.g. 120 kg" value={sellForm.quantity} onChange={(event) => setSellForm({ ...sellForm, quantity: event.target.value })} />
          <input className="input" value={selected.field || ''} readOnly />
          <button className="btn-primary" type="button" onClick={listCropForSale}><ShoppingBasket size={18} /> List in marketplace</button>
        </form>
      </Modal>
    </>
  );
}
