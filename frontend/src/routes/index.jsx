import { createBrowserRouter } from 'react-router-dom';
import ProtectedRoute from '../components/common/ProtectedRoute';
import AdminLayout from '../components/layout/AdminLayout';
import StaffLayout from '../components/layout/StaffLayout';
import LandingPage from '../pages/LandingPage';
import AdminLoginPage from '../pages/auth/AdminLoginPage';
import StaffLoginPage from '../pages/auth/StaffLoginPage';
import AdminDashboardPage from '../pages/admin/AdminDashboardPage';
import StaffManagementPage from '../pages/admin/StaffManagementPage';
import AddStaffPage from '../pages/admin/AddStaffPage';
import EditStaffPage from '../pages/admin/EditStaffPage';
import StaffDashboardPage from '../pages/staff/StaffDashboardPage';
import DonorVerificationPage from '../pages/staff/DonorVerificationPage';
import DonorManagementPage from '../pages/staff/DonorManagementPage';
import RecordDonationPage from '../pages/staff/RecordDonationPage';
import InventoryDashboardPage from '../pages/staff/InventoryDashboardPage';
import DonationHistoryPage from '../pages/staff/DonationHistoryPage';
import DonorRegistrationPage from '../pages/public/DonorRegistrationPage';
import NotFoundPage from '../pages/NotFoundPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <LandingPage />,
  },
  {
    path: '/register',
    element: <DonorRegistrationPage />,
  },
  {
    path: '/admin/login',
    element: <AdminLoginPage />,
  },
  {
    path: '/staff/login',
    element: <StaffLoginPage />,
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
    path: '/staff',
    element: (
      <ProtectedRoute requiredRole="STAFF">
        <StaffLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: 'dashboard',
        element: <StaffDashboardPage />,
      },
      {
        path: 'donors/verification',
        element: <DonorVerificationPage />,
      },
      {
        path: 'donors',
        element: <DonorManagementPage />,
      },
      {
        path: 'donations/record',
        element: <RecordDonationPage />,
      },
      {
        path: 'inventory',
        element: <InventoryDashboardPage />,
      },
      {
        path: 'donations/history',
        element: <DonationHistoryPage />,
      },
    ],
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
]);

export default router;
