import React, { useState, useEffect } from 'react';
import { Box, Typography, Grid, Card, CardContent, Button, CircularProgress, Alert } from '@mui/material';
import { People, PersonAdd, Bloodtype, VerifiedUser, PendingActions, TrendingUp } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { dashboardService } from '../../services/dashboardService';
import { toast } from 'react-toastify';

const StatCard = ({ title, value, icon, color, onClick }) => (
  <Card
    sx={{
      height: '100%',
      transition: 'transform 0.3s, box-shadow 0.3s',
      cursor: onClick ? 'pointer' : 'default',
      '&:hover': {
        transform: onClick ? 'translateY(-8px)' : 'none',
        boxShadow: onClick ? 6 : 3,
      },
    }}
    onClick={onClick}
  >
    <CardContent>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Box sx={{ p: 2, borderRadius: 2, bgcolor: `${color}.light`, color: `${color}.dark` }}>
          {icon}
        </Box>
        <Typography variant="h3" component="div" color={color} fontWeight="bold">
          {value}
        </Typography>
      </Box>
      <Typography variant="h6" color="text.secondary" gutterBottom>
        {title}
      </Typography>
    </CardContent>
  </Card>
);

const AdminDashboardPage = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalStaff: 0,
    totalDonors: 0,
    verifiedDonors: 0,
    pendingDonors: 0,
    totalDonations: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      setLoading(true);
      const data = await dashboardService.getStatistics();
      setStats(data);
      setError('');
    } catch (err) {
      setError('Failed to load dashboard statistics');
      toast.error('Failed to load dashboard statistics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom fontWeight="bold" color="primary">
        Dashboard
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Welcome to the Blood Bank Management System Admin Portal
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={4} lg={3}>
          <StatCard
            title="Total Staff"
            value={stats.totalStaff}
            icon={<People sx={{ fontSize: 32 }} />}
            color="primary"
            onClick={() => navigate('/admin/staff')}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4} lg={3}>
          <StatCard
            title="Total Donors"
            value={stats.totalDonors}
            icon={<Bloodtype sx={{ fontSize: 32 }} />}
            color="secondary"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4} lg={3}>
          <StatCard
            title="Verified Donors"
            value={stats.verifiedDonors}
            icon={<VerifiedUser sx={{ fontSize: 32 }} />}
            color="success"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4} lg={3}>
          <StatCard
            title="Pending Donors"
            value={stats.pendingDonors}
            icon={<PendingActions sx={{ fontSize: 32 }} />}
            color="warning"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4} lg={3}>
          <StatCard
            title="Total Donations"
            value={stats.totalDonations}
            icon={<TrendingUp sx={{ fontSize: 32 }} />}
            color="info"
          />
        </Grid>
      </Grid>

      <Box sx={{ mt: 4 }}>
        <Typography variant="h5" gutterBottom fontWeight="bold" color="primary">
          Quick Actions
        </Typography>
        <Grid container spacing={2} sx={{ mt: 2 }}>
          <Grid item xs={12} sm={6} md={4}>
            <Button
              variant="contained"
              size="large"
              fullWidth
              startIcon={<PersonAdd />}
              onClick={() => navigate('/admin/staff/add')}
              sx={{ py: 2 }}
            >
              Add Staff
            </Button>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Button
              variant="outlined"
              size="large"
              fullWidth
              startIcon={<People />}
              onClick={() => navigate('/admin/staff')}
              sx={{ py: 2 }}
            >
              View Staff
            </Button>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default AdminDashboardPage;
