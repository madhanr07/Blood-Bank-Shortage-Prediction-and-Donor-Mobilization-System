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
  IconButton,
  TextField,
  InputAdornment,
  Select,
  MenuItem,
  FormControl,
  TablePagination,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
  Alert,
  Divider,
  useTheme,
  alpha,
  Switch,
  FormControlLabel,
} from '@mui/material';
import {
  Search as SearchIcon,
  Visibility as ViewIcon,
  Edit as EditIcon,
  Block as BlockIcon,
  CheckCircle as CheckIcon,
  Refresh as RefreshIcon,
  Person as PersonIcon,
  Bloodtype as BloodtypeIcon,
  Close as CloseIcon,
  Save as SaveIcon,
} from '@mui/icons-material';
import { toast } from 'react-toastify';
import donorService from '../../services/donorService';

const DonorManagementPage = () => {
  const theme = useTheme();
  const [loading, setLoading] = useState(true);
  const [donors, setDonors] = useState([]);
  const [filteredDonors, setFilteredDonors] = useState([]);
  const [selectedDonor, setSelectedDonor] = useState(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [editForm, setEditForm] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [bloodGroupFilter, setBloodGroupFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    inactive: 0,
    recentlyDonated: 0,
  });

  useEffect(() => {
    fetchDonors();
  }, []);

  useEffect(() => {
    filterDonors();
  }, [donors, searchTerm, bloodGroupFilter, statusFilter]);

  const fetchDonors = async () => {
    try {
      setLoading(true);
      const response = await donorService.getAllDonors();
      const approvedDonors = response.data.filter((d) => d.verificationStatus === 'APPROVED');
      setDonors(approvedDonors);
      calculateStats(approvedDonors);
    } catch (error) {
      toast.error('Failed to fetch donors');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (donorList) => {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const stats = {
      total: donorList.length,
      active: donorList.filter((d) => d.accountActive).length,
      inactive: donorList.filter((d) => !d.accountActive).length,
      recentlyDonated: donorList.filter((d) => {
        if (!d.lastDonationDate) return false;
        const lastDonation = new Date(d.lastDonationDate);
        return lastDonation >= thirtyDaysAgo;
      }).length,
    };
    setStats(stats);
  };

  const filterDonors = () => {
    let filtered = [...donors];

    if (bloodGroupFilter !== 'ALL') {
      filtered = filtered.filter((d) => d.bloodGroup === bloodGroupFilter);
    }

    if (statusFilter !== 'ALL') {
      if (statusFilter === 'ACTIVE') {
        filtered = filtered.filter((d) => d.accountActive);
      } else if (statusFilter === 'INACTIVE') {
        filtered = filtered.filter((d) => !d.accountActive);
      }
    }

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (d) =>
          d.fullName?.toLowerCase().includes(term) ||
          d.donorCode?.toLowerCase().includes(term) ||
          d.phone?.includes(term) ||
          d.email?.toLowerCase().includes(term)
      );
    }

    setFilteredDonors(filtered);
    setPage(0);
  };

  const handleView = (donor) => {
    setSelectedDonor(donor);
    setViewDialogOpen(true);
  };

  const handleEdit = (donor) => {
    setSelectedDonor(donor);
    setEditForm({
      phone: donor.phone,
      email: donor.email,
      address: donor.address || '',
      city: donor.city || '',
      weight: donor.weight || '',
    });
    setEditDialogOpen(true);
  };

  const handleSaveEdit = async () => {
    try {
      await donorService.updateDonor(selectedDonor.id, editForm);
      toast.success('Donor updated successfully');
      setEditDialogOpen(false);
      fetchDonors();
    } catch (error) {
      toast.error('Failed to update donor');
      console.error(error);
    }
  };

  const handleToggleActive = async (donor) => {
    try {
      await donorService.updateDonor(donor.id, {
        accountActive: !donor.accountActive,
      });
      toast.success(`Donor ${donor.accountActive ? 'deactivated' : 'activated'} successfully`);
      fetchDonors();
    } catch (error) {
      toast.error('Failed to update donor status');
      console.error(error);
    }
  };

  const getAge = (dateOfBirth) => {
    if (!dateOfBirth) return '-';
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const getStatusChip = (accountActive) => {
    return (
      <Chip
        label={accountActive ? 'Active' : 'Inactive'}
        color={accountActive ? 'success' : 'default'}
        icon={accountActive ? <CheckIcon fontSize="small" /> : <BlockIcon fontSize="small" />}
        size="small"
        sx={{ fontWeight: 600 }}
      />
    );
  };

  const StatCard = ({ title, value, icon, color }) => (
    <Card
      sx={{
        height: '100%',
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 4,
        },
        background: `linear-gradient(135deg, ${alpha(theme.palette[color].main, 0.1)} 0%, ${alpha(theme.palette[color].main, 0.05)} 100%)`,
        border: `1px solid ${alpha(theme.palette[color].main, 0.2)}`,
      }}
    >
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {title}
            </Typography>
            <Typography variant="h4" fontWeight="bold" color={color}>
              {value}
            </Typography>
          </Box>
          <Box
            sx={{
              p: 2,
              borderRadius: 2,
              bgcolor: alpha(theme.palette[color].main, 0.15),
              color: theme.palette[color].main,
            }}
          >
            {icon}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );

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
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Donor Management
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Manage approved donor accounts
      </Typography>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Donors"
            value={stats.total}
            icon={<PersonIcon sx={{ fontSize: 32 }} />}
            color="primary"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Active Donors"
            value={stats.active}
            icon={<CheckIcon sx={{ fontSize: 32 }} />}
            color="success"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Inactive Donors"
            value={stats.inactive}
            icon={<BlockIcon sx={{ fontSize: 32 }} />}
            color="error"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Recently Donated (30 days)"
            value={stats.recentlyDonated}
            icon={<BloodtypeIcon sx={{ fontSize: 32 }} />}
            color="warning"
          />
        </Grid>
      </Grid>

      {/* Search and Filter */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} md={4}>
          <TextField
            fullWidth
            placeholder="Search by name, donor ID, phone, or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="action" />
                </InputAdornment>
              ),
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <FormControl fullWidth>
            <Select
              value={bloodGroupFilter}
              onChange={(e) => setBloodGroupFilter(e.target.value)}
              displayEmpty
            >
              <MenuItem value="ALL">All Blood Groups</MenuItem>
              <MenuItem value="A_POSITIVE">A+</MenuItem>
              <MenuItem value="A_NEGATIVE">A-</MenuItem>
              <MenuItem value="B_POSITIVE">B+</MenuItem>
              <MenuItem value="B_NEGATIVE">B-</MenuItem>
              <MenuItem value="AB_POSITIVE">AB+</MenuItem>
              <MenuItem value="AB_NEGATIVE">AB-</MenuItem>
              <MenuItem value="O_POSITIVE">O+</MenuItem>
              <MenuItem value="O_NEGATIVE">O-</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} md={3}>
          <FormControl fullWidth>
            <Select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              displayEmpty
            >
              <MenuItem value="ALL">All Status</MenuItem>
              <MenuItem value="ACTIVE">Active</MenuItem>
              <MenuItem value="INACTIVE">Inactive</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} md={2}>
          <Button
            fullWidth
            variant="outlined"
            startIcon={<RefreshIcon />}
            onClick={fetchDonors}
          >
            Refresh
          </Button>
        </Grid>
      </Grid>

      {/* Donors Table */}
      <Paper sx={{ width: '100%', overflow: 'hidden' }}>
        <TableContainer sx={{ maxHeight: 600 }}>
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 'bold', bgcolor: 'grey.50' }}>Donor ID</TableCell>
                <TableCell sx={{ fontWeight: 'bold', bgcolor: 'grey.50' }}>Name</TableCell>
                <TableCell sx={{ fontWeight: 'bold', bgcolor: 'grey.50' }}>Blood Group</TableCell>
                <TableCell sx={{ fontWeight: 'bold', bgcolor: 'grey.50' }}>Phone</TableCell>
                <TableCell sx={{ fontWeight: 'bold', bgcolor: 'grey.50' }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 'bold', bgcolor: 'grey.50' }}>Registration Date</TableCell>
                <TableCell sx={{ fontWeight: 'bold', bgcolor: 'grey.50' }}>Last Donation</TableCell>
                <TableCell sx={{ fontWeight: 'bold', bgcolor: 'grey.50' }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredDonors.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} align="center" sx={{ py: 8 }}>
                    <Alert severity="info">No donors found</Alert>
                  </TableCell>
                </TableRow>
              ) : (
                filteredDonors
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((donor) => (
                    <TableRow key={donor.id} hover>
                      <TableCell sx={{ fontFamily: 'monospace', fontWeight: 500 }}>
                        {donor.donorCode}
                      </TableCell>
                      <TableCell>{donor.fullName}</TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <BloodtypeIcon color="error" fontSize="small" />
                          {donor.bloodGroup}
                        </Box>
                      </TableCell>
                      <TableCell>{donor.phone}</TableCell>
                      <TableCell>{getStatusChip(donor.accountActive)}</TableCell>
                      <TableCell>
                        {donor.createdAt ? new Date(donor.createdAt).toLocaleDateString() : '-'}
                      </TableCell>
                      <TableCell>
                        {donor.lastDonationDate ? new Date(donor.lastDonationDate).toLocaleDateString() : 'Never'}
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', gap: 1 }}>
                          <IconButton size="small" onClick={() => handleView(donor)} color="primary">
                            <ViewIcon />
                          </IconButton>
                          <IconButton size="small" onClick={() => handleEdit(donor)} color="info">
                            <EditIcon />
                          </IconButton>
                          <IconButton
                            size="small"
                            onClick={() => handleToggleActive(donor)}
                            color={donor.accountActive ? 'warning' : 'success'}
                          >
                            {donor.accountActive ? <BlockIcon /> : <CheckIcon />}
                          </IconButton>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25, 50]}
          component="div"
          count={filteredDonors.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Paper>

      {/* View Donor Dialog */}
      <Dialog open={viewDialogOpen} onClose={() => setViewDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Donor Details</DialogTitle>
        <DialogContent>
          {selectedDonor && (
            <Box>
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle2" color="text.secondary">
                  Donor Code
                </Typography>
                <Typography variant="body1" sx={{ fontFamily: 'monospace', fontWeight: 500 }}>
                  {selectedDonor.donorCode}
                </Typography>
              </Box>
              <Divider sx={{ my: 2 }} />
              <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    Full Name
                  </Typography>
                  <Typography variant="body1">{selectedDonor.fullName}</Typography>
                </Box>
                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    Blood Group
                  </Typography>
                  <Typography variant="body1">{selectedDonor.bloodGroup}</Typography>
                </Box>
                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    Phone
                  </Typography>
                  <Typography variant="body1">{selectedDonor.phone}</Typography>
                </Box>
                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    Email
                  </Typography>
                  <Typography variant="body1">{selectedDonor.email}</Typography>
                </Box>
                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    Address
                  </Typography>
                  <Typography variant="body1">{selectedDonor.address || '-'}</Typography>
                </Box>
                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    City
                  </Typography>
                  <Typography variant="body1">{selectedDonor.city || '-'}</Typography>
                </Box>
                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    Weight
                  </Typography>
                  <Typography variant="body1">{selectedDonor.weight ? `${selectedDonor.weight} kg` : '-'}</Typography>
                </Box>
                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    Account Active
                  </Typography>
                  <Typography variant="body1">{selectedDonor.accountActive ? 'Yes' : 'No'}</Typography>
                </Box>
              </Box>
              <Divider sx={{ my: 2 }} />
              <Box>
                <Typography variant="subtitle2" color="text.secondary">
                  Last Donation
                </Typography>
                <Typography variant="body1">
                  {selectedDonor.lastDonationDate ? new Date(selectedDonor.lastDonationDate).toLocaleDateString() : 'Never'}
                </Typography>
              </Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setViewDialogOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Edit Donor Dialog */}
      <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)} maxWidth="sm" fullWidth
>
        <DialogTitle>Edit Donor</DialogTitle>
        <DialogContent>
          {selectedDonor && (
            <Box sx={{ mt: 2 }}>
              <Box sx={{ mb: 2, p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
                <Typography variant="subtitle2" color="text.secondary">
                  Donor Code
                </Typography>
                <Typography variant="body1" sx={{ fontFamily: 'monospace', fontWeight: 500 }}>
                  {selectedDonor.donorCode}
                </Typography>
              </Box>
              <TextField
                fullWidth
                label="Phone"
                margin="dense"
                value={editForm.phone}
                onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
              />
              <TextField
                fullWidth
                label="Email"
                margin="dense"
                value={editForm.email}
                onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
              />
              <TextField
                fullWidth
                label="Address"
                margin="dense"
                multiline
                rows={2}
                value={editForm.address}
                onChange={(e) => setEditForm({ ...editForm, address: e.target.value })}
              />
              <TextField
                fullWidth
                label="City"
                margin="dense"
                value={editForm.city}
                onChange={(e) => setEditForm({ ...editForm, city: e.target.value })}
              />
              <TextField
                fullWidth
                label="Weight (kg)"
                margin="dense"
                type="number"
                value={editForm.weight}
                onChange={(e) => setEditForm({ ...editForm, weight: e.target.value })}
              />
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" startIcon={<SaveIcon />} onClick={handleSaveEdit}>
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default DonorManagementPage;
