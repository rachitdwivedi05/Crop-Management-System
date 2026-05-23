import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from 'recharts';
import ChartCard from './ChartCard';

export default function GrowthLineChart({ data }) {
  return (
    <ChartCard title="Crop growth index" description="AI-normalized growth score across priority crops">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="month" stroke="#94a3b8" tickLine={false} axisLine={false} />
          <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} />
          <Tooltip contentStyle={{ borderRadius: 16, border: '1px solid #e2e8f0' }} />
          <Line type="monotone" dataKey="rice" stroke="#16a34a" strokeWidth={3} dot={false} />
          <Line type="monotone" dataKey="wheat" stroke="#eab308" strokeWidth={3} dot={false} />
          <Line type="monotone" dataKey="corn" stroke="#0ea5e9" strokeWidth={3} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
