import { Plus, Wallet } from 'lucide-react';
import { useEffect, useState } from 'react';
import DataTable from '../../components/DataTable';
import PageHeader from '../../components/PageHeader';
import StatCard from '../../components/StatCard';
import { orderRows } from '../../data/platformData';
import { platformService } from '../../services/platformService';

export default function FarmerDashboard() {
  const [orders, setOrders] = useState(orderRows);

  useEffect(() => {
    platformService.getOrders().then(setOrders);
  }, []);

  const columns = [
    { key: 'id', label: 'Order' },
    { key: 'product', label: 'Product', render: (row) => row.product || row.productId?.title },
    { key: 'buyer', label: 'Buyer', render: (row) => row.buyer || row.buyerId?.name },
    { key: 'amount', label: 'Amount', render: (row) => `Rs. ${(row.amount || row.totalAmount || 0).toLocaleString('en-IN')}` },
    { key: 'status', label: 'Status', render: (row) => <span className="rounded-full bg-field-100 px-3 py-1 text-xs font-bold text-field-700">{row.status}</span> },
  ];

  return (
    <>
      <PageHeader eyebrow="Farmer workspace" title="Sales, inventory, and fulfilment command center" description="Manage listings, orders, buyer conversations, wallet earnings, and market trends." action={<a className="btn-primary" href="/dashboard/crops"><Plus size={18} /> Add product</a>} />
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Inventory value" value="Rs. 18.4L" change="+12.1%" icon={Wallet} tone="field" />
        <StatCard label="Open orders" value="24" change="8 need action" icon={Wallet} tone="amber" />
        <StatCard label="Wallet balance" value="Rs. 4.8L" change="Rs. 86k pending" icon={Wallet} tone="sky" />
        <StatCard label="Rating" value="4.8" change="Verified seller" icon={Wallet} tone="lime" />
      </div>
      <div className="mt-6"><DataTable columns={columns} rows={orders} /></div>
    </>
  );
}
