import { Area, AreaChart, Bar, ComposedChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import ChartCard from './ChartCard';

export function RevenueTrendChart({ data }) {
  return (
    <ChartCard title="Revenue trends" description="Projected revenue, expenses, and profit">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="month" stroke="#94a3b8" tickLine={false} axisLine={false} />
          <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} />
          <Tooltip contentStyle={{ borderRadius: 16, border: '1px solid #e2e8f0' }} />
          <Legend />
          <Bar dataKey="expense" fill="#f59e0b" radius={[10, 10, 0, 0]} />
          <Area type="monotone" dataKey="revenue" fill="#2da84a33" stroke="#2da84a" strokeWidth={3} />
          <Area type="monotone" dataKey="profit" fill="#0ea5e933" stroke="#0ea5e9" strokeWidth={3} />
        </ComposedChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export function WaterConsumptionChart({ data }) {
  return (
    <ChartCard title="Water consumption" description="Daily irrigation volume by field priority">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="month" stroke="#94a3b8" tickLine={false} axisLine={false} />
          <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} />
          <Tooltip contentStyle={{ borderRadius: 16, border: '1px solid #e2e8f0' }} />
          <Area type="monotone" dataKey="expense" name="Water use" stroke="#0ea5e9" fill="#0ea5e933" strokeWidth={3} />
        </AreaChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
