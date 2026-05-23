import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ShieldCheck } from 'lucide-react';
import AuthLayout from '../../layouts/AuthLayout';
import { useAuth } from '../../context/AuthContext';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: 'rachitdwivedi05@gmail.com', password: '' });
  const [loading, setLoading] = useState(false);

  const submit = async (event, admin = false) => {
    event.preventDefault();
    setLoading(true);
    try {
      await login(form, admin);
      navigate(admin ? '/dashboard/admin' : '/dashboard');
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to monitor crops, alerts, weather, and revenue from your farm command center.">
      <form className="space-y-4" onSubmit={(event) => submit(event)}>
        <input className="input" type="email" placeholder="Email address" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
        <input className="input" type="password" placeholder="Password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} />
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
            <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-field-600 focus:ring-field-500" defaultChecked />
            Remember me
          </label>
          <Link className="font-semibold text-field-600 dark:text-field-300" to="/forgot-password">Forgot password?</Link>
        </div>
        <button className="btn-primary w-full" disabled={loading} type="submit">{loading ? 'Signing in...' : 'Login to dashboard'}</button>
        <button className="btn-secondary w-full" disabled={loading} type="button" onClick={(event) => submit(event, true)}><ShieldCheck size={18} /> Admin login</button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
        New to AgroPulse? <Link className="font-semibold text-field-600 dark:text-field-300" to="/signup">Create an account</Link>
      </p>
    </AuthLayout>
  );
}
