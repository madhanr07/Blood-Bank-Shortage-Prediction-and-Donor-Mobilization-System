import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  CircularProgress,
} from '@mui/material';
import {
  Add,
  Search,
  Edit,
  Delete,
  Visibility,
  Person,
  Email,
  Phone,
  Badge,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { staffService } from '../../services/staffService';
import { toast } from 'react-toastify';

const StaffManagementPage = () => {
  const navigate = useNavigate();
  const [staffList, setStaffList] = useState([]);
  const [filteredStaff, setFilteredStaff] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [deleteDialog, setDeleteDialog] = useState({ open: false, staffId: null, staffName: '' });

  useEffect(() => {
    fetchStaffList();
  }, []);

  useEffect(() => {
    const filtered = staffList.filter(
      (staff) =>
        staff.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        staff.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        staff.employeeCode.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredStaff(filtered);
  }, [searchQuery, staffList]);

  const fetchStaffList = async () => {
    try {
      setLoading(true);
      const response = await staffService.getAllStaff();
      setStaffList(response.data || []);
      setFilteredStaff(response.data || []);
      setError('');
    } catch (err) {
      setError('Failed to load staff list');
      toast.error('Failed to load staff list');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleAddStaff = () => {
    navigate('/admin/staff/add');
  };

  const handleEditStaff = (id) => {
    navigate(`/admin/staff/edit/${id}`);
  };

  const handleViewStaff = (id) => {
    navigate(`/admin/staff/edit/${id}`);
  };

  const handleDeleteClick = (staff) => {
    setDeleteDialog({
      open: true,
      staffId: staff.id,
      staffName: staff.fullName,
    });
  };

  const handleDeleteConfirm = async () => {
    try {
      await staffService.deleteStaff(deleteDialog.staffId);
      toast.success('Staff deleted successfully');
      setDeleteDialog({ open: false, staffId: null, staffName: '' });
      fetchStaffList();
    } catch (err) {
      toast.error('Failed to delete staff');
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialog({ open: false, staffId: null, staffName: '' });
  };

  const getStatusColor = (isActive) => {
    return isActive ? 'success' : 'error';
  };

  const getStatusLabel = (isActive) => {
    return isActive ? 'Active' : 'Inactive';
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
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1" fontWeight="bold" color="primary">
          Staff Management
        </Typography>
        <Button variant="contained" startIcon={<Add />} onClick={handleAddStaff} size="large">
          Add Staff
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      <Paper sx={{ mb: 3, p: 2 }}>
        <TextField
          fullWidth
          placeholder="Search by name, email, or employee code..."
          InputProps={{
            startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} />,
          }}
          value={searchQuery}
          onChange={handleSearch}
          variant="outlined"
        />
      </Paper>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Employee Code</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Phone</TableCell>
              <TableCell>Designation</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="center">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredStaff.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ py: 4 }}>
                  <Box sx={{ textAlign: 'center' }}>
                    <Badge sx={{ fontSize: 48, color: 'text.disabled', mb: 2 }} />
                    <Typography variant="body1" color="text.secondary">
                      {searchQuery ? 'No staff found matching your search' : 'No staff members found'}
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            ) : (
              filteredStaff.map((staff) => (
                <TableRow key={staff.id} hover>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Badge fontSize="small" color="primary" />
                      {staff.employeeCode}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Person fontSize="small" color="action" />
                      {staff.fullName}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Email fontSize="small" color="action" />
                      {staff.email}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Phone fontSize="small" color="action" />
                      {staff.phone}
                    </Box>
                  </TableCell>
                  <TableCell>{staff.designation}</TableCell>
                  <TableCell>
                    <Chip
                      label={getStatusLabel(staff.isActive)}
                      color={getStatusColor(staff.isActive)}
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="center">
                    <IconButton onClick={() => handleViewStaff(staff.id)} size="small" title="View">
                      <Visibility />
                    </IconButton>
                    <IconButton onClick={() => handleEditStaff(staff.id)} size="small" title="Edit">
                      <Edit />
                    </IconButton>
                    <IconButton
                      onClick={() => handleDeleteClick(staff)}
                      size="small"
                      title="Delete"
                      color="error"
                    >
                      <Delete />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={deleteDialog.open} onClose={handleDeleteCancel}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          Are you sure you want to delete <strong>{deleteDialog.staffName}</strong>? This action cannot be undone.
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteCancel}>Cancel</Button>
          <Button onClick={handleDeleteConfirm} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default StaffManagementPage;
