import { CalendarDays, Droplets } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import ProgressBar from '../../components/ProgressBar';
import { WaterConsumptionChart } from '../../charts/RevenueChart';
import { irrigationSchedules, revenueData } from '../../data/mockData';

export default function Irrigation() {
  return (
    <>
      <PageHeader eyebrow="Irrigation" title="Irrigation management" description="Coordinate water schedules, soil moisture, and consumption trends for efficient field operations." />
      <div className="grid gap-5 lg:grid-cols-[1fr_1fr]">
        <section className="grid gap-4">
          {irrigationSchedules.map((item) => (
            <article key={item.field} className="card">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold">{item.field}</h2>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{item.crop}</p>
                </div>
                <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-700 dark:bg-sky-500/15 dark:text-sky-200">{item.time}</span>
              </div>
              <div className="mt-5"><ProgressBar value={item.moisture} label="Soil moisture" /></div>
              <p className="mt-4 text-sm font-semibold text-slate-500 dark:text-slate-400">Duration: {item.duration}</p>
            </article>
          ))}
        </section>
        <section className="card">
          <div className="mb-5 flex items-center gap-3">
            <CalendarDays className="text-field-600" />
            <h2 className="text-lg font-bold">Irrigation calendar</h2>
          </div>
          <div className="grid grid-cols-7 gap-2 text-center text-sm">
            {Array.from({ length: 35 }).map((_, index) => (
              <div key={index} className={`rounded-xl p-3 font-semibold ${[3, 8, 15, 19, 24].includes(index) ? 'bg-field-600 text-white' : 'bg-slate-50 dark:bg-slate-950'}`}>
                {index + 1}
              </div>
            ))}
          </div>
          <div className="mt-5 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <Droplets size={17} className="text-field-600" /> Highlighted days include automated irrigation cycles.
          </div>
        </section>
      </div>
      <div className="mt-6"><WaterConsumptionChart data={revenueData} /></div>
    </>
  );
}
