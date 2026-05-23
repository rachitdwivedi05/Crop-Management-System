import { BadgeDollarSign, TrendingDown, TrendingUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import PageHeader from '../../components/PageHeader';
import CategoryPieChart from '../../charts/CategoryPieChart';
import { RevenueTrendChart } from '../../charts/RevenueChart';
import YieldBarChart from '../../charts/YieldBarChart';
import { categoryData, revenueData, yieldData } from '../../data/mockData';
import { farmService } from '../../services/farmService';

export default function Analytics() {
  const [analytics, setAnalytics] = useState({ revenueData, yieldData, cropCategories: categoryData });

  useEffect(() => {
    farmService.getAnalytics().then(setAnalytics);
  }, []);

  return (
    <>
      <PageHeader eyebrow="Analytics" title="Financial and crop performance analytics" description="Analyze profit, expenses, revenue trends, yield performance, and crop category mix." />
      <div className="grid gap-4 md:grid-cols-3">
        {[
          { label: 'Gross revenue', value: '₹12.3L', icon: BadgeDollarSign, color: 'field' },
          { label: 'Profit margin', value: '52%', icon: TrendingUp, color: 'sky' },
          { label: 'Expense variance', value: '-7.8%', icon: TrendingDown, color: 'amber' },
        ].map(({ label, value, icon: Icon }) => (
          <div key={label} className="card flex items-center gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-field-100 text-field-700 dark:bg-field-500/15 dark:text-field-200"><Icon /></span>
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
              <p className="text-2xl font-extrabold">{value}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6"><RevenueTrendChart data={analytics.revenueData || revenueData} /></div>
      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <YieldBarChart data={analytics.yieldData || yieldData} />
        <CategoryPieChart data={analytics.cropCategories || categoryData} />
      </div>
      <section className="mt-6 card">
        <h2 className="text-lg font-bold">Expense reports</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-4">
          {['Seeds ₹1.03L', 'Fertilizer ₹1.81L', 'Labor ₹1.43L', 'Equipment ₹79.7k'].map((item) => (
            <div key={item} className="rounded-2xl bg-slate-50 p-4 text-sm font-bold dark:bg-slate-950">{item}</div>
          ))}
        </div>
      </section>
    </>
  );
}
