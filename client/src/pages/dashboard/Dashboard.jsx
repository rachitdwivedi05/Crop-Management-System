import { Activity, AlertTriangle } from 'lucide-react';
import { useEffect, useState } from 'react';
import PageHeader from '../../components/PageHeader';
import StatCard from '../../components/StatCard';
import CategoryPieChart from '../../charts/CategoryPieChart';
import GrowthLineChart from '../../charts/GrowthLineChart';
import YieldBarChart from '../../charts/YieldBarChart';
import { activities, alerts, categoryData, growthData, stats, yieldData } from '../../data/mockData';
import LoadingSkeleton from '../../components/Skeleton';
import { farmService } from '../../services/farmService';

export default function Dashboard() {
  const [dashboard, setDashboard] = useState({ stats, alerts, growthData, yieldData, categoryData });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    farmService.getDashboard()
      .then(setDashboard)
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <PageHeader eyebrow="Overview" title="Farm intelligence dashboard" description="Track crop health, irrigation, weather, revenue, and urgent actions across your active fields." />
      {loading && <LoadingSkeleton count={6} />}
      {!loading && (
      <>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {dashboard.stats.map((stat) => <StatCard key={stat.label} {...stat} />)}
      </div>
      <div className="mt-6 grid gap-5 xl:grid-cols-[1.5fr_1fr]">
        <GrowthLineChart data={dashboard.growthData} />
        <CategoryPieChart data={dashboard.categoryData} />
      </div>
      <div className="mt-6 grid gap-5 xl:grid-cols-[1fr_1fr_1fr]">
        <YieldBarChart data={dashboard.yieldData} />
        <section className="card">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-lg font-bold">Recent activities</h2>
            <Activity size={18} className="text-field-600" />
          </div>
          <div className="space-y-4">
            {activities.map(({ title, time, icon: Icon }) => (
              <div key={title} className="flex gap-3 rounded-2xl bg-slate-50 p-3 dark:bg-slate-950">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-field-100 text-field-700 dark:bg-field-500/15 dark:text-field-200"><Icon size={18} /></span>
                <div>
                  <p className="text-sm font-semibold">{title}</p>
                  <p className="mt-1 text-xs text-slate-500">{time}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="card">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-lg font-bold">Alerts panel</h2>
            <AlertTriangle size={18} className="text-amber-500" />
          </div>
          <div className="space-y-4">
            {dashboard.alerts.map((alert) => (
              <div key={alert.title} className="rounded-2xl border border-slate-100 p-4 dark:border-white/10">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-bold">{alert.title}</p>
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-700 dark:bg-amber-500/15 dark:text-amber-200">{alert.level}</span>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{alert.body}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
      </>
      )}
    </>
  );
}
