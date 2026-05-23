export default function DataTable({ columns, rows, empty = 'No records found' }) {
  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="text-xs uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
            <tr>
              {columns.map((column) => <th className="px-3 py-4" key={column.key}>{column.label}</th>)}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-white/10">
            {rows.map((row, index) => (
              <tr key={row.id || index}>
                {columns.map((column) => (
                  <td className="px-3 py-4" key={column.key}>{column.render ? column.render(row) : row[column.key]}</td>
                ))}
              </tr>
            ))}
            {!rows.length && (
              <tr>
                <td className="px-3 py-10 text-center text-slate-500 dark:text-slate-400" colSpan={columns.length}>{empty}</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
