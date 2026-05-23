import { ArrowDownRight, ArrowUpRight, Wallet } from 'lucide-react';
import DataTable from '../../components/DataTable';
import PageHeader from '../../components/PageHeader';
import StatCard from '../../components/StatCard';

const transactions = [
  { id: 'TXN-9201', type: 'Credit', amount: 180000, status: 'success', date: '23 May 2026' },
  { id: 'TXN-9200', type: 'Hold', amount: 98400, status: 'pending', date: '22 May 2026' },
  { id: 'TXN-9199', type: 'Debit', amount: 12000, status: 'success', date: '21 May 2026' },
];

export default function WalletPage() {
  const columns = [
    { key: 'id', label: 'Reference' },
    { key: 'type', label: 'Type' },
    { key: 'amount', label: 'Amount', render: (row) => `Rs. ${row.amount.toLocaleString('en-IN')}` },
    { key: 'status', label: 'Status' },
    { key: 'date', label: 'Date' },
  ];

  return (
    <>
      <PageHeader eyebrow="Wallet" title="Earnings and settlements" description="Track payout-ready balance, pending holds, and transaction history." />
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Available balance" value="Rs. 4.8L" change="Ready for payout" icon={Wallet} tone="field" />
        <StatCard label="Pending" value="Rs. 86k" change="2 open orders" icon={ArrowDownRight} tone="amber" />
        <StatCard label="Lifetime earnings" value="Rs. 38.2L" change="+22.8%" icon={ArrowUpRight} tone="lime" />
      </div>
      <div className="mt-6"><DataTable columns={columns} rows={transactions} /></div>
    </>
  );
}
