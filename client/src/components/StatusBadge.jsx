const classes = {
  Healthy: 'bg-field-100 text-field-700 dark:bg-field-500/15 dark:text-field-200',
  Irrigating: 'bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-200',
  'Harvest Ready': 'bg-harvest-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-200',
  Monitoring: 'bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-200',
  'Needs Care': 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-200',
};

export default function StatusBadge({ status }) {
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-bold ${classes[status] || classes.Healthy}`}>
      {status}
    </span>
  );
}
