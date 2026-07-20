import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  TextField,
  Paper,
  Grid,
  MenuItem,
  CircularProgress,
  Alert,
} from '@mui/material';
import { ArrowBack, Save } from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { staffService } from '../../services/staffService';
import { toast } from 'react-toastify';

const validationSchema = yup.object().shape({
  fullName: yup
    .string()
    .required('Full name is required')
    .min(2, 'Full name must be at least 2 characters')
    .max(100, 'Full name must not exceed 100 characters'),
  phone: yup
    .string()
    .required('Phone is required')
    .matches(/^[0-9]{10,20}$/, 'Phone must be 10-20 digits'),
  gender: yup.string().required('Gender is required'),
  designation: yup
    .string()
    .required('Designation is required')
    .min(2, 'Designation must be at least 2 characters')
    .max(100, 'Designation must not exceed 100 characters'),
  address: yup.string().max(255, 'Address must not exceed 255 characters'),
});

const EditStaffPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState('');
  const [staffData, setStaffData] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      gender: '',
      designation: '',
      address: '',
    },
  });

  useEffect(() => {
    fetchStaffDetails();
  }, [id]);

  const fetchStaffDetails = async () => {
    try {
      setFetching(true);
      const response = await staffService.getStaffById(id);
      const staff = response.data;
      setStaffData(staff);
      
      reset({
        fullName: staff.fullName || '',
        phone: staff.phone || '',
        gender: staff.gender || '',
        designation: staff.designation || '',
        address: staff.address || '',
      });
      
      setError('');
    } catch (err) {
      const errorMessage = err.message || 'Failed to load staff details';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setFetching(false);
    }
  };

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      setError('');

      await staffService.updateStaff(id, data);
      toast.success('Staff updated successfully');
      navigate('/admin/staff');
    } catch (err) {
      const errorMessage = err.message || 'Failed to update staff';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    navigate('/admin/staff');
  };

  if (fetching) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <Button onClick={handleBack} startIcon={<ArrowBack />} sx={{ mr: 2 }}>
          Back
        </Button>
        <Typography variant="h4" component="h1" fontWeight="bold" color="primary">
          Edit Staff
        </Typography>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      {staffData && (
        <Paper sx={{ p: 4 }}>
          <Box sx={{ mb: 3, p: 2, bgcolor: 'background.default', borderRadius: 1 }}>
            <Typography variant="body2" color="text.secondary">
              <strong>Employee Code:</strong> {staffData.employeeCode} | 
              <strong> Email:</strong> {staffData.email} | 
              <strong> Username:</strong> {staffData.username}
            </Typography>
          </Box>

          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Full Name"
                  {...register('fullName')}
                  error={!!errors.fullName}
                  helperText={errors.fullName?.message}
                  disabled={loading}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Phone"
                  {...register('phone')}
                  error={!!errors.phone}
                  helperText={errors.phone?.message}
                  disabled={loading}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Gender"
                  select
                  {...register('gender')}
                  error={!!errors.gender}
                  helperText={errors.gender?.message}
                  disabled={loading}
                >
                  <MenuItem value="MALE">Male</MenuItem>
                  <MenuItem value="FEMALE">Female</MenuItem>
                  <MenuItem value="OTHER">Other</MenuItem>
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Designation"
                  {...register('designation')}
                  error={!!errors.designation}
                  helperText={errors.designation?.message}
                  disabled={loading}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Address"
                  multiline
                  rows={2}
                  {...register('address')}
                  error={!!errors.address}
                  helperText={errors.address?.message}
                  disabled={loading}
                />
              </Grid>
            </Grid>

            <Box sx={{ mt: 4, display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
              <Button
                variant="outlined"
                onClick={handleBack}
                disabled={loading}
                size="large"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="contained"
                startIcon={loading ? <CircularProgress size={20} /> : <Save />}
                disabled={loading}
                size="large"
              >
                {loading ? 'Updating...' : 'Update Staff'}
              </Button>
            </Box>
          </form>
        </Paper>
      )}
    </Box>
  );
};

export default EditStaffPage;
