import React from 'react';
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
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { staffService } from '../../services/staffService';
import { toast } from 'react-toastify';

const validationSchema = yup.object().shape({
  employeeCode: yup
    .string()
    .required('Employee code is required')
    .min(3, 'Employee code must be at least 3 characters')
    .max(20, 'Employee code must not exceed 20 characters'),
  fullName: yup
    .string()
    .required('Full name is required')
    .min(2, 'Full name must be at least 2 characters')
    .max(100, 'Full name must not exceed 100 characters'),
  email: yup
    .string()
    .required('Email is required')
    .email('Email must be valid')
    .max(100, 'Email must not exceed 100 characters'),
  username: yup
    .string()
    .required('Username is required')
    .min(3, 'Username must be at least 3 characters')
    .max(50, 'Username must not exceed 50 characters'),
  password: yup
    .string()
    .required('Password is required')
    .min(8, 'Password must be at least 8 characters'),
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
  joiningDate: yup
    .date()
    .required('Joining date is required')
    .max(new Date(), 'Joining date must be in the past')
    .typeError('Invalid date'),
});

const AddStaffPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: {
      employeeCode: '',
      fullName: '',
      email: '',
      username: '',
      password: '',
      phone: '',
      gender: '',
      designation: '',
      address: '',
      joiningDate: '',
    },
  });

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      setError('');

      const staffData = {
        ...data,
        joiningDate: new Date(data.joiningDate).toISOString().split('T')[0],
      };

      await staffService.createStaff(staffData);
      toast.success('Staff created successfully');
      navigate('/admin/staff');
    } catch (err) {
      const errorMessage = err.message || 'Failed to create staff';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    navigate('/admin/staff');
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <Button onClick={handleBack} startIcon={<ArrowBack />} sx={{ mr: 2 }}>
          Back
        </Button>
        <Typography variant="h4" component="h1" fontWeight="bold" color="primary">
          Add New Staff
        </Typography>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      <Paper sx={{ p: 4 }}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Employee Code"
                {...register('employeeCode')}
                error={!!errors.employeeCode}
                helperText={errors.employeeCode?.message}
                disabled={loading}
              />
            </Grid>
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
                label="Email"
                type="email"
                {...register('email')}
                error={!!errors.email}
                helperText={errors.email?.message}
                disabled={loading}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Username"
                {...register('username')}
                error={!!errors.username}
                helperText={errors.username?.message}
                disabled={loading}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Password"
                type="password"
                {...register('password')}
                error={!!errors.password}
                helperText={errors.password?.message}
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
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Joining Date"
                type="date"
                InputLabelProps={{ shrink: true }}
                {...register('joiningDate')}
                error={!!errors.joiningDate}
                helperText={errors.joiningDate?.message}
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
              {loading ? 'Creating...' : 'Create Staff'}
            </Button>
          </Box>
        </form>
      </Paper>
    </Box>
  );
};

export default AddStaffPage;
