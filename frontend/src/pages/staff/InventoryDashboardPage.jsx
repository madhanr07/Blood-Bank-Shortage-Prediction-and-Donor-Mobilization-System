import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Button,
  CircularProgress,
  Alert,
  useTheme,
  alpha,
  TablePagination,
} from '@mui/material';
import {
  Bloodtype as BloodtypeIcon,
  Inventory as InventoryIcon,
  Warning as WarningIcon,
  Refresh as RefreshIcon,
  TrendingUp as TrendingUpIcon,
  CheckCircle as CheckIcon,
  Error as ErrorIcon,
} from '@mui/icons-material';
import { toast } from 'react-toastify';
import inventoryService from '../../services/inventoryService';

const InventoryDashboardPage = () => {
  const theme = useTheme();
  const [loading, setLoading] = useState(true);
  const [inventory, setInventory] = useState([]);
  const [lowStockAlerts, setLowStockAlerts] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  useEffect(() => {
    fetchInventory();
  }, []);

  const fetchInventory = async () => {
    try {
      setLoading(true);
      const response = await inventoryService.getAllInventory();
      setInventory(response.data);
      
      const alerts = response.data.filter(
        (item) => item.availableUnits < item.minimumThreshold
      );
      setLowStockAlerts(alerts);
    } catch (error) {
      toast.error('Failed to fetch inventory');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getStockStatus = (available, threshold) => {
    const ratio = available / threshold;
    if (ratio >= 2) return { status: 'Good', color: 'success', icon: <CheckIcon /> };
    if (ratio >= 1) return { status: 'Adequate', color: 'info', icon: <CheckIcon /> };
    if (ratio >= 0.5) return { status: 'Low', color: 'warning', icon: <WarningIcon /> };
    return { status: 'Critical', color: 'error', icon: <ErrorIcon /> };
  };

  const getStockColor = (available, threshold) => {
    const ratio = available / threshold;
    if (ratio >= 2) return 'success';
    if (ratio >= 1) return 'info';
    if (ratio >= 0.5) return 'warning';
    return 'error';
  };

  const InventoryCard = ({ bloodGroup, units, threshold, status }) => {
    const stockStatus = getStockStatus(units, threshold);
    const stockColor = getStockColor(units, threshold);

    return (
      <Card
        sx={{
          height: '100%',
          transition: 'transform 0.2s, box-shadow 0.2s',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: 4,
          },
          background: `linear-gradient(135deg, ${alpha(theme.palette[stockColor].main, 0.1)} 0%, ${alpha(theme.palette[stockColor].main, 0.05)} 100%)`,
          border: `1px solid ${alpha(theme.palette[stockColor].main, 0.2)}`,
        }}
      >
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box
                sx={{
                  p: 1.5,
                  borderRadius: 2,
                  bgcolor: alpha(theme.palette[stockColor].main, 0.15),
                  color: theme.palette[stockColor].main,
                }}
              >
                <BloodtypeIcon sx={{ fontSize: 32 }} />
              </Box>
              <Box>
                <Typography variant="h6" fontWeight="bold">
                  {bloodGroup.replace('_', ' ')}
                </Typography>
                <Chip
                  label={stockStatus.status}
                  color={stockStatus.color}
                  size="small"
                  icon={stockStatus.icon}
                  sx={{ fontWeight: 600 }}
                />
              </Box>
            </Box>
          </Box>
          <Typography variant="h3" fontWeight="bold" color={stockColor}>
            {units}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Available Units
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Threshold: {threshold} units
          </Typography>
        </CardContent>
      </Card>
    );
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Blood Inventory
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Monitor and manage blood stock levels
          </Typography>
        </Box>
        <Button
          variant="outlined"
          startIcon={<RefreshIcon />}
          onClick={fetchInventory}
        >
          Refresh
        </Button>
      </Box>

      {/* Low Stock Alerts */}
      {lowStockAlerts.length > 0 && (
        <Alert severity="error" sx={{ mb: 3 }} icon={<WarningIcon />}>
          <Typography variant="subtitle1" fontWeight="bold">
            Low Stock Alert
          </Typography>
          <Typography variant="body2">
            {lowStockAlerts.length} blood group(s) are below minimum threshold
          </Typography>
        </Alert>
      )}

      {/* Inventory Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {inventory.map((item) => (
          <Grid item xs={12} sm={6} md={3} key={item.id}>
            <InventoryCard
              bloodGroup={item.bloodGroup}
              units={item.availableUnits}
              threshold={item.minimumThreshold}
              status={getStockStatus(item.availableUnits, item.minimumThreshold)}
            />
          </Grid>
        ))}
      </Grid>

      {/* Inventory Table */}
      <Paper sx={{ width: '100%', overflow: 'hidden' }}>
        <Box sx={{ p: 2, bgcolor: 'grey.50' }}>
          <Typography variant="h6" fontWeight="bold">
            Inventory Details
          </Typography>
        </Box>
        <TableContainer sx={{ maxHeight: 500 }}>
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 'bold', bgcolor: 'grey.50' }}>Blood Group</TableCell>
                <TableCell sx={{ fontWeight: 'bold', bgcolor: 'grey.50' }}>Available Units</TableCell>
                <TableCell sx={{ fontWeight: 'bold', bgcolor: 'grey.50' }}>Reserved Units</TableCell>
                <TableCell sx={{ fontWeight: 'bold', bgcolor: 'grey.50' }}>Expired Units</TableCell>
                <TableCell sx={{ fontWeight: 'bold', bgcolor: 'grey.50' }}>Minimum Threshold</TableCell>
                <TableCell sx={{ fontWeight: 'bold', bgcolor: 'grey.50' }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 'bold', bgcolor: 'grey.50' }}>Last Updated</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {inventory.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} align="center" sx={{ py: 8 }}>
                    <Alert severity="info">No inventory records found</Alert>
                  </TableCell>
                </TableRow>
              ) : (
                inventory
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((item) => {
                    const stockStatus = getStockStatus(item.availableUnits, item.minimumThreshold);
                    return (
                      <TableRow key={item.id} hover>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <BloodtypeIcon color="error" fontSize="small" />
                            {item.bloodGroup.replace('_', ' ')}
                          </Box>
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>{item.availableUnits}</TableCell>
                        <TableCell>{item.reservedUnits}</TableCell>
                        <TableCell sx={{ color: 'error.main' }}>{item.expiredUnits}</TableCell>
                        <TableCell>{item.minimumThreshold}</TableCell>
                        <TableCell>
                          <Chip
                            label={stockStatus.status}
                            color={stockStatus.color}
                            size="small"
                            icon={stockStatus.icon}
                            sx={{ fontWeight: 600 }}
                          />
                        </TableCell>
                        <TableCell>
                          {item.lastUpdated
                            ? new Date(item.lastUpdated).toLocaleString()
                            : '-'}
                        </TableCell>
                      </TableRow>
                    );
                  })
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={inventory.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Paper>

      {/* Low Stock Details */}
      {lowStockAlerts.length > 0 && (
        <Paper sx={{ mt: 3, p: 3, bgcolor: alpha(theme.palette.error.main, 0.05) }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <WarningIcon sx={{ fontSize: 32, color: 'error.main', mr: 2 }} />
            <Typography variant="h5" fontWeight="bold" color="error.main">
              Low Stock Details
            </Typography>
          </Box>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            The following blood groups require immediate attention:
          </Typography>
          <Grid container spacing={2}>
            {lowStockAlerts
              .sort((a, b) => a.availableUnits - b.availableUnits)
              .map((item) => (
                <Grid item xs={12} sm={6} md={4} key={item.id}>
                  <Card sx={{ bgcolor: 'background.paper' }}>
                    <CardContent>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                        <Typography variant="h6" fontWeight="bold">
                          {item.bloodGroup.replace('_', ' ')}
                        </Typography>
                        <Chip
                          label="Critical"
                          color="error"
                          size="small"
                          icon={<ErrorIcon />}
                        />
                      </Box>
                      <Typography variant="body2" color="text.secondary">
                        Available: {item.availableUnits} units
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Threshold: {item.minimumThreshold} units
                      </Typography>
                      <Typography variant="caption" color="error.main" sx={{ mt: 1, display: 'block' }}>
                        Shortage: {item.minimumThreshold - item.availableUnits} units
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
          </Grid>
        </Paper>
      )}
    </Box>
  );
};

export default InventoryDashboardPage;
