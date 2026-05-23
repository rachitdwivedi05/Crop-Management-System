import { Navigate, Outlet } from 'react-router-dom';
import LoadingSkeleton from './Skeleton';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ adminOnly = false }) {
  const { user, loading, isAuthenticated } = useAuth();

  if (loading) return <div className="page-shell p-6"><LoadingSkeleton count={6} /></div>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (adminOnly && user?.role !== 'admin') return <Navigate to="/dashboard" replace />;

  return <Outlet />;
}
