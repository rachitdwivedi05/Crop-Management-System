import { TrendingDown, TrendingUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import DataTable from '../../components/DataTable';
import PageHeader from '../../components/PageHeader';
import { platformService } from '../../services/platformService';

export default function MandiPrices() {
  const [filters, setFilters] = useState({ crop: '', state: '', market: '' });
  const [data, setData] = useState({ prices: [], trends: { chart: [], rising: [], falling: [] } });

  useEffect(() => {
    platformService.getMandiPrices(filters).then(setData);
  }, [filters]);

  const columns = [
    { key: 'crop', label: 'Crop' },
    { key: 'state', label: 'State' },
    { key: 'market', label: 'Market' },
    { key: 'modalPrice', label: 'Modal price', render: (row) => `Rs. ${row.modalPrice.toLocaleString('en-IN')}` },
    { key: 'range', label: 'Range', render: (row) => `Rs. ${row.minPrice} - Rs. ${row.maxPrice}` },
    { key: 'change', label: 'Trend', render: (row) => <span className={row.change >= 0 ? 'text-field-600' : 'text-rose-600'}>{row.change >= 0 ? '+' : ''}{row.change || 0}%</span> },
  ];

  return (
    <main className="page-shell px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <PageHeader eyebrow="Live mandi prices" title="Market intelligence for better selling decisions" description="Search by crop, state, and mandi market. Architecture is ready for live government or partner price APIs." />
        <div className="mb-6 grid gap-3 md:grid-cols-3">
          <input className="input" placeholder="Crop" value={filters.crop} onChange={(event) => setFilters({ ...filters, crop: event.target.value })} />
          <input className="input" placeholder="State" value={filters.state} onChange={(event) => setFilters({ ...filters, state: event.target.value })} />
          <input className="input" placeholder="Market" value={filters.market} onChange={(event) => setFilters({ ...filters, market: event.target.value })} />
        </div>
        <div className="grid gap-5 lg:grid-cols-[1.4fr_0.8fr]">
          <section className="card">
            <h2 className="text-lg font-bold">Price trend</h2>
            <div className="mt-5 h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.trends.chart}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="day" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip />
                  <Area type="monotone" dataKey="modalPrice" stroke="#2da84a" fill="#2da84a33" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </section>
          <section className="grid gap-5">
            <div className="card"><TrendingUp className="text-field-600" /><h2 className="mt-3 font-bold">Top rising</h2>{data.trends.rising?.map((item) => <p key={item.crop} className="mt-2 text-sm">{item.crop} +{item.change}%</p>)}</div>
            <div className="card"><TrendingDown className="text-rose-600" /><h2 className="mt-3 font-bold">Top falling</h2>{data.trends.falling?.map((item) => <p key={item.crop} className="mt-2 text-sm">{item.crop} {item.change}%</p>)}</div>
          </section>
        </div>
        <div className="mt-6"><DataTable columns={columns} rows={data.prices} /></div>
      </div>
    </main>
  );
}
