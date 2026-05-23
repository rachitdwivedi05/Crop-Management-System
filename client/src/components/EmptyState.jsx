import { Sprout } from 'lucide-react';

export default function EmptyState({ title = 'Nothing here yet', description = 'Create your first item to get started.', action }) {
  return (
    <div className="card flex min-h-64 flex-col items-center justify-center text-center">
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-field-100 text-field-700 dark:bg-field-500/15 dark:text-field-200">
        <Sprout />
      </span>
      <h3 className="mt-5 text-xl font-extrabold">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-6 text-slate-500 dark:text-slate-400">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
