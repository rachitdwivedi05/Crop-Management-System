import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import AuthLayout from '../../layouts/AuthLayout';
import { useAuth } from '../../context/AuthContext';

export default function Signup() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', role: 'farmer' });
  const [loading, setLoading] = useState(false);

  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));
  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      await register(form);
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Create your workspace" subtitle="Start with crop intelligence, field analytics, disease detection, and irrigation planning.">
      <form className="space-y-4" onSubmit={submit}>
        <input className="input" placeholder="Farm or organization name" value={form.name} onChange={(event) => update('name', event.target.value)} />
        <div className="grid gap-4 sm:grid-cols-2">
          <input className="input" placeholder="Phone" value={form.phone} onChange={(event) => update('phone', event.target.value)} />
          <select className="input" value={form.role} onChange={(event) => update('role', event.target.value)}>
            <option value="farmer">Farmer</option>
            <option value="buyer">Buyer / Trader</option>
          </select>
        </div>
        <input className="input" type="email" placeholder="Email address" value={form.email} onChange={(event) => update('email', event.target.value)} />
        <input className="input" type="password" placeholder="Create password" value={form.password} onChange={(event) => update('password', event.target.value)} />
        <button className="btn-primary w-full" disabled={loading} type="submit">{loading ? 'Creating account...' : 'Create account'}</button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
        Already have an account? <Link className="font-semibold text-field-600 dark:text-field-300" to="/login">Login</Link>
      </p>
    </AuthLayout>
  );
}
