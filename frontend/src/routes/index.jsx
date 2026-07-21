import { createBrowserRouter } from 'react-router-dom';
import { Box, Typography } from '@mui/material';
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
import DonorLoginPage from '../pages/public/DonorLoginPage';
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
    path: '/donor/login',
    element: <DonorLoginPage />,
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
    path: '/donor',
    element: (
      <ProtectedRoute requiredRole="DONOR">
        <Box sx={{ p: 4 }}>
          <Typography variant="h4">Donor Dashboard - Coming Soon</Typography>
          <Typography variant="body1" sx={{ mt: 2 }}>
            Your donor portal is being developed. Please check back later.
          </Typography>
        </Box>
      </ProtectedRoute>
    ),
    children: [
      {
        path: 'dashboard',
        element: (
          <Box sx={{ p: 4 }}>
            <Typography variant="h4">Donor Dashboard - Coming Soon</Typography>
            <Typography variant="body1" sx={{ mt: 2 }}>
              Your donor portal is being developed. Please check back later.
            </Typography>
          </Box>
        ),
      },
    ],
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
]);

export default router;
