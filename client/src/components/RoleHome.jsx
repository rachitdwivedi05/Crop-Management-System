import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function RoleHome() {
  const { user } = useAuth();

  if (user?.role === 'admin') return <Navigate to="/dashboard/admin" replace />;
  if (user?.role === 'buyer') return <Navigate to="/dashboard/buyer" replace />;
  return <Navigate to="/dashboard/farmer" replace />;
}
