import { Navigate } from 'react-router-dom';
import { useAdmin } from '../context/AdminContext';
import AdminLayout from './AdminLayout';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAdmin();

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return <AdminLayout>{children}</AdminLayout>;
};

export default ProtectedRoute;

