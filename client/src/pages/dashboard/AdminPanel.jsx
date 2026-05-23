import { Trash2, Users, Wheat } from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import PageHeader from '../../components/PageHeader';
import StatCard from '../../components/StatCard';
import { farmService } from '../../services/farmService';
import api from '../../services/api';

export default function AdminPanel() {
  const [users, setUsers] = useState([]);
  const [analytics, setAnalytics] = useState({ totalUsers: 0, totalCrops: 0, farmers: 0, admins: 0 });

  const load = async () => {
    try {
      const [usersData, analyticsData] = await Promise.all([
        farmService.getAdminUsers(),
        farmService.getAdminAnalytics(),
      ]);
      setUsers(usersData);
      setAnalytics(analyticsData);
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const deleteUser = async (id) => {
    try {
      await api.delete(`/admin/user/${id}`);
      toast.success('User deleted');
      load();
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <>
      <PageHeader eyebrow="Admin Panel" title="System overview" description="Manage users, crops, analytics, marketplace activity, and platform-level operations." />
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Total users" value={String(analytics.totalUsers)} change={`${analytics.farmers} farmers`} icon={Users} tone="field" />
        <StatCard label="Total crops" value={String(analytics.totalCrops)} change={`${analytics.activeCrops || 0} active`} icon={Wheat} tone="lime" />
        <StatCard label="Admins" value={String(analytics.admins)} change="Role protected" icon={Users} tone="sky" />
        <StatCard label="Harvest ready" value={String(analytics.harvestReadyCrops || 0)} change="Across platform" icon={Wheat} tone="amber" />
      </div>
      <section className="card mt-6 overflow-hidden">
        <h2 className="text-lg font-bold">User management</h2>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="text-xs uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
              <tr>
                <th className="py-3">Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Role</th>
                <th>Created</th>
                <th className="text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/10">
              {users.map((user) => (
                <tr key={user._id}>
                  <td className="py-4 font-bold">{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.phone || '-'}</td>
                  <td><span className="rounded-full bg-field-100 px-3 py-1 text-xs font-bold text-field-700 dark:bg-field-500/15 dark:text-field-200">{user.role}</span></td>
                  <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                  <td className="text-right">
                    <button className="inline-grid h-9 w-9 place-items-center rounded-xl text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10" onClick={() => deleteUser(user._id)} aria-label="Delete user">
                      <Trash2 size={17} />
                    </button>
                  </td>
                </tr>
              ))}
              {!users.length && (
                <tr>
                  <td colSpan="6" className="py-10 text-center text-slate-500 dark:text-slate-400">No users found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
