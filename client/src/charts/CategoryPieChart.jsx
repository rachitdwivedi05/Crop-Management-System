import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import ChartCard from './ChartCard';

const colors = ['#2da84a', '#84cc16', '#eab308', '#0ea5e9'];

export default function CategoryPieChart({ data }) {
  return (
    <ChartCard title="Crop categories" description="Acreage distribution by crop group">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={62} outerRadius={96} paddingAngle={4}>
            {data.map((entry, index) => (
              <Cell key={entry.name} fill={colors[index % colors.length]} />
            ))}
          </Pie>
          <Tooltip contentStyle={{ borderRadius: 16, border: '1px solid #e2e8f0' }} />
        </PieChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
