import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Button,
  TextField,
  InputAdornment,
  Select,
  MenuItem,
  FormControl,
  TablePagination,
  Drawer,
  CircularProgress,
  Alert,
  Divider,
  useTheme,
  alpha,
} from '@mui/material';
import {
  Search as SearchIcon,
  Visibility as ViewIcon,
  Refresh as RefreshIcon,
  Person as PersonIcon,
  Bloodtype as BloodtypeIcon,
  CalendarToday as CalendarIcon,
  LocalHospital as HospitalIcon,
  Badge as BadgeIcon,
  Close as CloseIcon,
} from '@mui/icons-material';
import { toast } from 'react-toastify';
import donationService from '../../services/donationService';

const DonationHistoryPage = () => {
  const theme = useTheme();
  const [loading, setLoading] = useState(true);
  const [donations, setDonations] = useState([]);
  const [filteredDonations, setFilteredDonations] = useState([]);
  const [selectedDonation, setSelectedDonation] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [bloodGroupFilter, setBloodGroupFilter] = useState('ALL');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const bloodGroups = [
    'ALL',
    'A_POSITIVE',
    'A_NEGATIVE',
    'B_POSITIVE',
    'B_NEGATIVE',
    'AB_POSITIVE',
    'AB_NEGATIVE',
    'O_POSITIVE',
    'O_NEGATIVE',
  ];

  useEffect(() => {
    fetchDonations();
  }, []);

  useEffect(() => {
    filterDonations();
  }, [donations, searchTerm, bloodGroupFilter]);

  const fetchDonations = async () => {
    try {
      setLoading(true);
      const response = await donationService.getAllDonations();
      setDonations(response.data);
    } catch (error) {
      toast.error('Failed to fetch donation history');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const filterDonations = () => {
    let filtered = [...donations];

    if (bloodGroupFilter !== 'ALL') {
      filtered = filtered.filter((d) => d.bloodGroup === bloodGroupFilter);
    }

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (d) =>
          d.donorName?.toLowerCase().includes(term) ||
          d.donorCode?.toLowerCase().includes(term) ||
          d.staffName?.toLowerCase().includes(term) ||
          d.staffCode?.toLowerCase().includes(term)
      );
    }

    setFilteredDonations(filtered);
    setPage(0);
  };

  const handleViewDetails = (donation) => {
    setSelectedDonation(donation);
    setDrawerOpen(true);
  };

  const getStatusChip = (status) => {
    return (
      <Chip
        label={status}
        color={status === 'COMPLETED' ? 'success' : 'default'}
        size="small"
        sx={{ fontWeight: 600 }}
      />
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
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Donation History
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        View and search donation records
      </Typography>

      {/* Search and Filter */}
      <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
        <TextField
          sx={{ flexGrow: 1, minWidth: 250 }}
          placeholder="Search by donor name, donor code, staff name, or staff code..."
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
        <FormControl sx={{ minWidth: 150 }}>
          <Select
            value={bloodGroupFilter}
            onChange={(e) => setBloodGroupFilter(e.target.value)}
            displayEmpty
          >
            <MenuItem value="ALL">All Blood Groups</MenuItem>
            {bloodGroups.slice(1).map((bg) => (
              <MenuItem key={bg} value={bg}>
                {bg.replace('_', ' ')}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <Button
          variant="outlined"
          startIcon={<RefreshIcon />}
          onClick={fetchDonations}
        >
          Refresh
        </Button>
      </Box>

      {/* Donations Table */}
      <Paper sx={{ width: '100%', overflow: 'hidden' }}>
        <TableContainer sx={{ maxHeight: 600 }}>
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 'bold', bgcolor: 'grey.50' }}>Donation ID</TableCell>
                <TableCell sx={{ fontWeight: 'bold', bgcolor: 'grey.50' }}>Donor</TableCell>
                <TableCell sx={{ fontWeight: 'bold', bgcolor: 'grey.50' }}>Blood Group</TableCell>
                <TableCell sx={{ fontWeight: 'bold', bgcolor: 'grey.50' }}>Units (ml)</TableCell>
                <TableCell sx={{ fontWeight: 'bold', bgcolor: 'grey.50' }}>Staff</TableCell>
                <TableCell sx={{ fontWeight: 'bold', bgcolor: 'grey.50' }}>Donation Date</TableCell>
                <TableCell sx={{ fontWeight: 'bold', bgcolor: 'grey.50' }}>Expiry Date</TableCell>
                <TableCell sx={{ fontWeight: 'bold', bgcolor: 'grey.50' }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 'bold', bgcolor: 'grey.50' }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredDonations.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={9} align="center" sx={{ py: 8 }}>
                    <Alert severity="info">No donation records found</Alert>
                  </TableCell>
                </TableRow>
              ) : (
                filteredDonations
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((donation) => (
                    <TableRow key={donation.id} hover>
                      <TableCell sx={{ fontFamily: 'monospace', fontWeight: 500 }}>
                        #{donation.id}
                      </TableCell>
                      <TableCell>
                        <Box>
                          <Typography variant="body1" fontWeight={500}>
                            {donation.donorName}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {donation.donorCode}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <BloodtypeIcon color="error" fontSize="small" />
                          {donation.bloodGroup?.replace('_', ' ')}
                        </Box>
                      </TableCell>
                      <TableCell sx={{ fontWeight: 'bold' }}>{donation.quantityMl}</TableCell>
                      <TableCell>
                        <Box>
                          <Typography variant="body1">{donation.staffName}</Typography>
                          <Typography variant="caption" color="text.secondary">
                            {donation.staffCode}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        {donation.donationDate
                          ? new Date(donation.donationDate).toLocaleDateString()
                          : '-'}
                      </TableCell>
                      <TableCell>
                        {donation.expiryDate
                          ? new Date(donation.expiryDate).toLocaleDateString()
                          : '-'}
                      </TableCell>
                      <TableCell>{getStatusChip(donation.status)}</TableCell>
                      <TableCell>
                        <Button
                          size="small"
                          onClick={() => handleViewDetails(donation)}
                          startIcon={<ViewIcon />}
                        >
                          View
                        </Button>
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
          count={filteredDonations.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Paper>

      {/* Donation Details Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: { width: 500, maxWidth: '90vw' },
        }}
      >
        {selectedDonation && (
          <Box sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h5" fontWeight="bold">
                Donation Details
              </Typography>
              <IconButton onClick={() => setDrawerOpen(false)}>
                <CloseIcon />
              </IconButton>
            </Box>

            <Box sx={{ mb: 3 }}>
              <Chip
                label={selectedDonation.status}
                color={selectedDonation.status === 'COMPLETED' ? 'success' : 'default'}
                sx={{ fontWeight: 'bold' }}
              />
            </Box>

            <Box sx={{ mb: 3 }}>
              <Typography variant="subtitle2" color="text.secondary">
                Donation ID
              </Typography>
              <Typography variant="body1" sx={{ fontFamily: 'monospace', fontWeight: 500 }}>
                #{selectedDonation.id}
              </Typography>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Box sx={{ mb: 3 }}>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                <PersonIcon sx={{ verticalAlign: 'middle', mr: 1 }} />
                Donor Information
              </Typography>
              <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    Donor Name
                  </Typography>
                  <Typography variant="body1">{selectedDonation.donorName}</Typography>
                </Box>
                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    Donor Code
                  </Typography>
                  <Typography variant="body1" sx={{ fontFamily: 'monospace' }}>
                    {selectedDonation.donorCode}
                  </Typography>
                </Box>
              </Box>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Box sx={{ mb: 3 }}>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                <BloodtypeIcon sx={{ verticalAlign: 'middle', mr: 1 }} />
                Donation Information
              </Typography>
              <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    Blood Group
                  </Typography>
                  <Typography variant="body1">
                    {selectedDonation.bloodGroup?.replace('_', ' ')}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    Quantity
                  </Typography>
                  <Typography variant="body1">{selectedDonation.quantityMl} ml</Typography>
                </Box>
                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    Donation Date
                  </Typography>
                  <Typography variant="body1">
                    {selectedDonation.donationDate
                      ? new Date(selectedDonation.donationDate).toLocaleDateString()
                      : '-'}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    Expiry Date
                  </Typography>
                  <Typography variant="body1">
                    {selectedDonation.expiryDate
                      ? new Date(selectedDonation.expiryDate).toLocaleDateString()
                      : '-'}
                  </Typography>
                </Box>
              </Box>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Box sx={{ mb: 3 }}>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                <BadgeIcon sx={{ verticalAlign: 'middle', mr: 1 }} />
                Staff Information
              </Typography>
              <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    Staff Name
                  </Typography>
                  <Typography variant="body1">{selectedDonation.staffName}</Typography>
                </Box>
                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    Staff Code
                  </Typography>
                  <Typography variant="body1" sx={{ fontFamily: 'monospace' }}>
                    {selectedDonation.staffCode}
                  </Typography>
                </Box>
              </Box>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Box sx={{ mb: 3 }}>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                <CalendarIcon sx={{ verticalAlign: 'middle', mr: 1 }} />
                Timestamps
              </Typography>
              <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    Created At
                  </Typography>
                  <Typography variant="body1">
                    {selectedDonation.createdAt
                      ? new Date(selectedDonation.createdAt).toLocaleString()
                      : '-'}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    Updated At
                  </Typography>
                  <Typography variant="body1">
                    {selectedDonation.updatedAt
                      ? new Date(selectedDonation.updatedAt).toLocaleString()
                      : '-'}
                  </Typography>
                </Box>
              </Box>
            </Box>

            {selectedDonation.remarks && (
              <>
                <Divider sx={{ my: 2 }} />
                <Box sx={{ mb: 3 }}>
                  <Typography variant="h6" fontWeight="bold" gutterBottom>
                    Remarks
                  </Typography>
                  <Typography variant="body1">{selectedDonation.remarks}</Typography>
                </Box>
              </>
            )}
          </Box>
        )}
      </Drawer>
    </Box>
  );
};

export default DonationHistoryPage;
