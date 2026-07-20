import { createBrowserRouter } from 'react-router-dom';
import ProtectedRoute from '../components/common/ProtectedRoute';
import AdminLayout from '../components/layout/AdminLayout';
import LandingPage from '../pages/LandingPage';
import AdminLoginPage from '../pages/auth/AdminLoginPage';
import AdminDashboardPage from '../pages/admin/AdminDashboardPage';
import StaffManagementPage from '../pages/admin/StaffManagementPage';
import AddStaffPage from '../pages/admin/AddStaffPage';
import EditStaffPage from '../pages/admin/EditStaffPage';
import NotFoundPage from '../pages/NotFoundPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <LandingPage />,
  },
  {
    path: '/admin/login',
    element: <AdminLoginPage />,
  },
  {
    path: '/admin',
    element: (
      <ProtectedRoute requiredRole="ADMIN">
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: 'dashboard',
        element: <AdminDashboardPage />,
      },
      {
        path: 'staff',
        element: <StaffManagementPage />,
      },
      {
        path: 'staff/add',
        element: <AddStaffPage />,
      },
      {
        path: 'staff/edit/:id',
        element: <EditStaffPage />,
      },
    ],
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
]);

export default router;
