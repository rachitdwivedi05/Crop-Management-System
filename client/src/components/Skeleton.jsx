export function SkeletonCard() {
  return (
    <div className="card animate-pulse">
      <div className="h-4 w-24 rounded bg-slate-200 dark:bg-slate-800" />
      <div className="mt-4 h-8 w-32 rounded bg-slate-200 dark:bg-slate-800" />
      <div className="mt-6 h-28 rounded-xl bg-slate-200 dark:bg-slate-800" />
    </div>
  );
}

export default function LoadingSkeleton({ count = 3 }) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {Array.from({ length: count }).map((_, index) => (
        <SkeletonCard key={index} />
      ))}
    </div>
  );
}
