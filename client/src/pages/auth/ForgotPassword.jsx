import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import AuthLayout from '../../layouts/AuthLayout';

export default function ForgotPassword() {
  return (
    <AuthLayout title="Reset password" subtitle="Enter your email and we will send secure recovery instructions to your farm admin inbox.">
      <form className="space-y-4">
        <input className="input" type="email" placeholder="Email address" />
        <button className="btn-primary w-full" type="button" onClick={() => toast.success('Password recovery flow is ready for email provider integration')}>Send reset link</button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
        Remembered it? <Link className="font-semibold text-field-600 dark:text-field-300" to="/login">Back to login</Link>
      </p>
    </AuthLayout>
  );
}
