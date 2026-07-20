import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CircularProgress,
  Alert,
  Chip,
  Button,
  Paper,
} from '@mui/material';
import {
  People as PeopleIcon,
  VerifiedUser as VerifiedIcon,
  Pending as PendingIcon,
  Bloodtype as BloodtypeIcon,
  Inventory as InventoryIcon,
  Warning as WarningIcon,
  TrendingUp as TrendingUpIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { staffDashboardService } from '../../services/staffDashboardService';

const StatCard = ({ title, value, icon, color, subtitle }) => (
  <Card
    sx={{
      height: '100%',
      transition: 'transform 0.2s, box-shadow 0.2s',
      '&:hover': {
        transform: 'translateY(-4px)',
        boxShadow: 4,
      },
    }}
  >
    <CardContent>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: `${color}.light` }}>
          {icon}
        </Box>
        <Chip label="Live" size="small" color={color} />
      </Box>
      <Typography variant="h3" component="div" fontWeight="bold" color="text.primary">
        {value}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
        {title}
      </Typography>
      {subtitle && (
        <Typography variant="caption" color="text.secondary">
          {subtitle}
        </Typography>
      )}
    </CardContent>
  </Card>
);

const QuickActionCard = ({ title, icon, description, enabled, onClick }) => (
  <Card
    sx={{
      height: '100%',
      transition: 'transform 0.2s, box-shadow 0.2s',
      cursor: enabled ? 'pointer' : 'not-allowed',
      opacity: enabled ? 1 : 0.6,
      '&:hover': enabled ? {
        transform: 'translateY(-4px)',
        boxShadow: 4,
      } : {},
    }}
    onClick={enabled ? onClick : undefined}
  >
    <CardContent>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
        <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: 'primary.light', mr: 2 }}>
          {icon}
        </Box>
        <Typography variant="h6" fontWeight="bold">
          {title}
        </Typography>
      </Box>
      <Typography variant="body2" color="text.secondary">
        {description}
      </Typography>
      {!enabled && (
        <Chip
          label="Coming Soon"
          size="small"
          color="default"
          sx={{ mt: 2 }}
        />
      )}
    </CardContent>
  </Card>
);

const StaffDashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await staffDashboardService.getDashboardStats();
      setStats(data);
    } catch (err) {
      const errorMessage = err.message || 'Failed to load dashboard statistics';
      setError(errorMessage);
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
      <Typography variant="h4" component="h1" fontWeight="bold" color="primary" gutterBottom>
        Staff Dashboard
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        Welcome to the Blood Bank Operations Center
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      {stats && (
        <>
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={6} md={4}>
              <StatCard
                title="Total Registered Donors"
                value={stats.totalDonors}
                icon={<PeopleIcon sx={{ fontSize: 32, color: 'primary.main' }} />}
                color="primary"
                subtitle="All registered donors"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <StatCard
                title="Verified Donors"
                value={stats.verifiedDonors}
                icon={<VerifiedIcon sx={{ fontSize: 32, color: 'success.main' }} />}
                color="success"
                subtitle="Approved for donations"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <StatCard
                title="Pending Verification"
                value={stats.pendingVerification}
                icon={<PendingIcon sx={{ fontSize: 32, color: 'warning.main' }} />}
                color="warning"
                subtitle="Awaiting approval"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <StatCard
                title="Today's Donations"
                value={stats.todayDonations}
                icon={<BloodtypeIcon sx={{ fontSize: 32, color: 'error.main' }} />}
                color="error"
                subtitle="Recorded today"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <StatCard
                title="Available Blood Units"
                value={stats.totalUnits}
                icon={<InventoryIcon sx={{ fontSize: 32, color: 'info.main' }} />}
                color="info"
                subtitle="Total inventory"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <StatCard
                title="Low Stock Alerts"
                value={stats.lowStock.length}
                icon={<WarningIcon sx={{ fontSize: 32, color: 'error.main' }} />}
                color="error"
                subtitle="Below threshold"
              />
            </Grid>
          </Grid>

          <Typography variant="h5" fontWeight="bold" sx={{ mb: 3 }}>
            Quick Actions
          </Typography>
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={6} md={4}>
              <QuickActionCard
                title="Record Donation"
                icon={<BloodtypeIcon sx={{ fontSize: 32, color: 'error.main' }} />}
                description="Record a new blood donation from a donor"
                enabled={true}
                onClick={() => navigate('/staff/donations/record')}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <QuickActionCard
                title="Verify Donors"
                icon={<VerifiedIcon sx={{ fontSize: 32, color: 'success.main' }} />}
                description="Review and approve pending donor registrations"
                enabled={true}
                onClick={() => navigate('/staff/donors/verification')}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <QuickActionCard
                title="Manage Donors"
                icon={<PeopleIcon sx={{ fontSize: 32, color: 'primary.main' }} />}
                description="View and manage donor information"
                enabled={true}
                onClick={() => navigate('/staff/donors')}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <QuickActionCard
                title="Blood Inventory"
                icon={<InventoryIcon sx={{ fontSize: 32, color: 'info.main' }} />}
                description="Monitor and manage blood stock levels"
                enabled={true}
                onClick={() => navigate('/staff/inventory')}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <QuickActionCard
                title="Donation History"
                icon={<TrendingUpIcon sx={{ fontSize: 32, color: 'secondary.main' }} />}
                description="View historical donation records"
                enabled={true}
                onClick={() => navigate('/staff/donations/history')}
              />
            </Grid>
          </Grid>

          {stats.lowStock.length > 0 && (
            <Paper sx={{ p: 3, mb: 4, bgcolor: 'error.light' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <WarningIcon sx={{ fontSize: 32, color: 'error.main', mr: 2 }} />
                <Typography variant="h5" fontWeight="bold" color="error.main">
                  Low Stock Alert
                </Typography>
              </Box>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
                The following blood groups are below the minimum threshold:
              </Typography>
              <Grid container spacing={2}>
                {stats.lowStock.map((item) => (
                  <Grid item xs={12} sm={6} md={4} key={item.bloodGroup}>
                    <Card sx={{ bgcolor: 'background.paper' }}>
                      <CardContent>
                        <Typography variant="h6" fontWeight="bold">
                          {item.bloodGroup}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {item.units} units available
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Paper>
          )}

          <Paper sx={{ p: 3 }}>
            <Typography variant="h5" fontWeight="bold" sx={{ mb: 2 }}>
              Recent Activity
            </Typography>
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <Typography variant="body1" color="text.secondary">
                No recent activity to display
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Activity logs will appear here as you perform operations
              </Typography>
            </Box>
          </Paper>
        </>
      )}
    </Box>
  );
};

export default StaffDashboardPage;
