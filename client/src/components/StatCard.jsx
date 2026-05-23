import { motion } from 'framer-motion';

const toneClasses = {
  field: 'bg-field-100 text-field-700 dark:bg-field-500/15 dark:text-field-200',
  emerald: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-200',
  amber: 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-200',
  sky: 'bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-200',
  lime: 'bg-lime-100 text-lime-700 dark:bg-lime-500/15 dark:text-lime-200',
  green: 'bg-green-100 text-green-700 dark:bg-green-500/15 dark:text-green-200',
};

export default function StatCard({ label, value, change, icon: Icon, tone = 'field' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className="card"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
          <p className="mt-3 text-3xl font-extrabold tracking-tight">{value}</p>
          <p className="mt-2 text-sm font-semibold text-field-600 dark:text-field-300">{change}</p>
        </div>
        <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${toneClasses[tone]}`}>
          <Icon size={22} />
        </span>
      </div>
    </motion.div>
  );
}
