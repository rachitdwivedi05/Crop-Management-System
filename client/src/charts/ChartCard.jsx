export default function ChartCard({ title, description, children }) {
  return (
    <section className="card">
      <div className="mb-5">
        <h2 className="text-lg font-bold">{title}</h2>
        {description && <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{description}</p>}
      </div>
      <div className="h-72">{children}</div>
    </section>
  );
}
