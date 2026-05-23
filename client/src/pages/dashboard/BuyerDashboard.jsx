import { Heart, MessageCircle, PackageCheck, ShoppingBag } from 'lucide-react';
import { useEffect, useState } from 'react';
import DataTable from '../../components/DataTable';
import PageHeader from '../../components/PageHeader';
import StatCard from '../../components/StatCard';
import { orderRows } from '../../data/platformData';
import { platformService } from '../../services/platformService';

export default function BuyerDashboard() {
  const [orders, setOrders] = useState(orderRows);

  useEffect(() => {
    platformService.getOrders().then(setOrders);
  }, []);

  const columns = [
    { key: 'id', label: 'Order' },
    { key: 'product', label: 'Product', render: (row) => row.product || row.productId?.title },
    { key: 'amount', label: 'Amount', render: (row) => `Rs. ${(row.amount || row.totalAmount || 0).toLocaleString('en-IN')}` },
    { key: 'status', label: 'Status', render: (row) => <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-700">{row.status}</span> },
  ];

  return (
    <>
      <PageHeader eyebrow="Buyer workspace" title="Procurement and order tracking" description="Browse verified supply, save favorites, chat with farmers, and track orders." action={<a className="btn-primary" href="/marketplace"><ShoppingBag size={18} /> Browse market</a>} />
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Active orders" value="18" change="4 in transit" icon={PackageCheck} tone="field" />
        <StatCard label="Wishlist" value="42" change="Saved lots" icon={Heart} tone="amber" />
        <StatCard label="Messages" value="7" change="2 unread" icon={MessageCircle} tone="sky" />
        <StatCard label="Monthly spend" value="Rs. 27.2L" change="+9.8%" icon={ShoppingBag} tone="lime" />
      </div>
      <div className="mt-6"><DataTable columns={columns} rows={orders} /></div>
    </>
  );
}
