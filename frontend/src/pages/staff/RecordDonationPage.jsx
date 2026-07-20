import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Button,
  TextField,
  InputAdornment,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Chip,
  Alert,
  CircularProgress,
  Paper,
  Divider,
  useTheme,
  alpha,
} from '@mui/material';
import {
  Search as SearchIcon,
  Person as PersonIcon,
  Bloodtype as BloodtypeIcon,
  CalendarToday as CalendarIcon,
  LocalHospital as HospitalIcon,
  CheckCircle as CheckIcon,
  ArrowBack as BackIcon,
  ArrowForward as NextIcon,
  Save as SaveIcon,
  Warning as WarningIcon,
  Info as InfoIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import donorService from '../../services/donorService';
import donationService from '../../services/donationService';

const steps = [
  {
    label: 'Search Donor',
    description: 'Find an approved donor',
  },
  {
    label: 'Select Donor',
    description: 'Review donor information',
  },
  {
    label: 'Donation Details',
    description: 'Enter donation information',
  },
  {
    label: 'Review',
    description: 'Confirm donation details',
  },
  {
    label: 'Complete',
    description: 'Donation recorded successfully',
  },
];

const RecordDonationPage = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [selectedDonor, setSelectedDonor] = useState(null);
  const [donationForm, setDonationForm] = useState({
    donorId: null,
    bloodGroup: '',
    quantityMl: 450,
    donationDate: new Date().toISOString().split('T')[0],
    expiryDate: '',
    remarks: '',
  });
  const [errors, setErrors] = useState({});

  const bloodGroups = [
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
    if (donationForm.donationDate) {
      const donationDate = new Date(donationForm.donationDate);
      const expiryDate = new Date(donationDate);
      expiryDate.setDate(expiryDate.getDate() + 42);
      setDonationForm({
        ...donationForm,
        expiryDate: expiryDate.toISOString().split('T')[0],
      });
    }
  }, [donationForm.donationDate]);

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      toast.error('Please enter a search term');
      return;
    }

    try {
      setLoading(true);
      const response = await donorService.getAllDonors();
      const approvedDonors = response.data.filter(
        (d) =>
          d.verificationStatus === 'APPROVED' &&
          d.accountActive &&
          (d.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            d.donorCode?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            d.phone?.includes(searchTerm) ||
            d.bloodGroup?.toLowerCase().includes(searchTerm.toLowerCase()))
      );
      setSearchResults(approvedDonors);
      
      if (approvedDonors.length === 0) {
        toast.info('No approved donors found matching your search');
      }
    } catch (error) {
      toast.error('Failed to search donors');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectDonor = (donor) => {
    setSelectedDonor(donor);
    setDonationForm({
      ...donationForm,
      donorId: donor.id,
      bloodGroup: donor.bloodGroup,
    });
    setActiveStep(2);
  };

  const validateStep3 = () => {
    const newErrors = {};
    
    if (!donationForm.donorId) {
      newErrors.donorId = 'Donor is required';
    }
    if (!donationForm.bloodGroup) {
      newErrors.bloodGroup = 'Blood group is required';
    }
    if (!donationForm.quantityMl || donationForm.quantityMl <= 0) {
      newErrors.quantityMl = 'Quantity must be greater than 0';
    }
    if (!donationForm.donationDate) {
      newErrors.donationDate = 'Donation date is required';
    }
    if (!donationForm.expiryDate) {
      newErrors.expiryDate = 'Expiry date is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateStep3()) {
      return;
    }

    try {
      setLoading(true);
      await donationService.recordDonation(donationForm);
      toast.success('Donation recorded successfully');
      setActiveStep(4);
    } catch (error) {
      toast.error('Failed to record donation');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const handleNext = () => {
    if (activeStep === 0 && searchResults.length > 0) {
      setActiveStep(1);
    } else if (activeStep === 2) {
      if (validateStep3()) {
        setActiveStep(3);
      }
    } else if (activeStep === 3) {
      handleSubmit();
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

  const getDaysSinceLastDonation = (lastDonationDate) => {
    if (!lastDonationDate) return 'Never donated';
    const today = new Date();
    const lastDonation = new Date(lastDonationDate);
    const diffTime = Math.abs(today - lastDonation);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return `${diffDays} days ago`;
  };

  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Box>
            <Typography variant="h6" gutterBottom>
              Search for an Approved Donor
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Search by donor ID, name, phone, or blood group
            </Typography>
            
            <Grid container spacing={2} sx={{ mb: 3 }}>
              <Grid item xs={12} md={8}>
                <TextField
                  fullWidth
                  placeholder="Enter donor ID, name, phone, or blood group..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <Button
                  fullWidth
                  variant="contained"
                  onClick={handleSearch}
                  disabled={loading}
                  startIcon={<SearchIcon />}
                >
                  Search
                </Button>
              </Grid>
            </Grid>

            {loading && (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                <CircularProgress />
              </Box>
            )}

            {searchResults.length > 0 && (
              <Grid container spacing={2}>
                {searchResults.map((donor) => (
                  <Grid item xs={12} md={6} key={donor.id}>
                    <Card
                      sx={{
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        '&:hover': {
                          transform: 'translateY(-4px)',
                          boxShadow: 4,
                        },
                      }}
                      onClick={() => handleSelectDonor(donor)}
                    >
                      <CardContent>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                          <Box
                            sx={{
                              p: 1.5,
                              borderRadius: 2,
                              bgcolor: alpha(theme.palette.error.main, 0.1),
                              mr: 2,
                            }}
                          >
                            <BloodtypeIcon color="error" />
                          </Box>
                          <Box>
                            <Typography variant="h6" fontWeight="bold">
                              {donor.fullName}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {donor.donorCode}
                            </Typography>
                          </Box>
                        </Box>
                        <Grid container spacing={2}>
                          <Grid item xs={6}>
                            <Typography variant="body2" color="text.secondary">
                              Blood Group
                            </Typography>
                            <Typography variant="body1" fontWeight="bold">
                              {donor.bloodGroup}
                            </Typography>
                          </Grid>
                          <Grid item xs={6}>
                            <Typography variant="body2" color="text.secondary">
                              Age
                            </Typography>
                            <Typography variant="body1">{getAge(donor.dateOfBirth)}</Typography>
                          </Grid>
                          <Grid item xs={6}>
                            <Typography variant="body2" color="text.secondary">
                              Phone
                            </Typography>
                            <Typography variant="body1">{donor.phone}</Typography>
                          </Grid>
                          <Grid item xs={6}>
                            <Typography variant="body2" color="text.secondary">
                              Last Donation
                            </Typography>
                            <Typography variant="body1">
                              {getDaysSinceLastDonation(donor.lastDonationDate)}
                            </Typography>
                          </Grid>
                        </Grid>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            )}
          </Box>
        );

      case 1:
        return (
          <Box>
            <Typography variant="h6" gutterBottom>
              Donor Information
            </Typography>
            {selectedDonor && (
              <Card sx={{ mb: 3 }}>
                <CardContent>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={6}>
                      <Typography variant="body2" color="text.secondary">
                        Donor Code
                      </Typography>
                      <Typography variant="body1" sx={{ fontFamily: 'monospace', fontWeight: 500 }}>
                        {selectedDonor.donorCode}
                      </Typography>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <Typography variant="body2" color="text.secondary">
                        Full Name
                      </Typography>
                      <Typography variant="body1">{selectedDonor.fullName}</Typography>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <Typography variant="body2" color="text.secondary">
                        Blood Group
                      </Typography>
                      <Typography variant="body1">{selectedDonor.bloodGroup}</Typography>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <Typography variant="body2" color="text.secondary">
                        Age
                      </Typography>
                      <Typography variant="body1">{getAge(selectedDonor.dateOfBirth)}</Typography>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <Typography variant="body2" color="text.secondary">
                        Gender
                      </Typography>
                      <Typography variant="body1">{selectedDonor.gender}</Typography>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <Typography variant="body2" color="text.secondary">
                        Last Donation
                      </Typography>
                      <Typography variant="body1">
                        {selectedDonor.lastDonationDate
                          ? new Date(selectedDonor.lastDonationDate).toLocaleDateString()
                          : 'Never'}
                      </Typography>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            )}
          </Box>
        );

      case 2:
        return (
          <Box>
            <Typography variant="h6" gutterBottom>
              Donation Details
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Enter the donation information
            </Typography>

            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth error={!!errors.bloodGroup}>
                  <InputLabel>Blood Group</InputLabel>
                  <Select
                    value={donationForm.bloodGroup}
                    onChange={(e) => setDonationForm({ ...donationForm, bloodGroup: e.target.value })}
                    label="Blood Group"
                    disabled={!!selectedDonor}
                  >
                    {bloodGroups.map((bg) => (
                      <MenuItem key={bg} value={bg}>
                        {bg.replace('_', ' ')}
                      </MenuItem>
                    ))}
                  </Select>
                  {errors.bloodGroup && (
                    <Typography variant="caption" color="error">
                      {errors.bloodGroup}
                    </Typography>
                  )}
                </FormControl>
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Quantity (ml)"
                  type="number"
                  value={donationForm.quantityMl}
                  onChange={(e) => setDonationForm({ ...donationForm, quantityMl: parseInt(e.target.value) || 0 })}
                  error={!!errors.quantityMl}
                  helperText={errors.quantityMl || 'Standard donation is 450ml'}
                  InputProps={{
                    inputProps: { min: 1, max: 500 },
                  }}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Donation Date"
                  type="date"
                  value={donationForm.donationDate}
                  onChange={(e) => setDonationForm({ ...donationForm, donationDate: e.target.value })}
                  error={!!errors.donationDate}
                  helperText={errors.donationDate}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Expiry Date"
                  type="date"
                  value={donationForm.expiryDate}
                  onChange={(e) => setDonationForm({ ...donationForm, expiryDate: e.target.value })}
                  error={!!errors.expiryDate}
                  helperText={errors.expiryDate || 'Blood expires after 42 days'}
                  InputLabelProps={{ shrink: true }}
                  disabled
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Remarks"
                  multiline
                  rows={3}
                  value={donationForm.remarks}
                  onChange={(e) => setDonationForm({ ...donationForm, remarks: e.target.value })}
                  placeholder="Optional notes about this donation..."
                />
              </Grid>
            </Grid>
          </Box>
        );

      case 3:
        return (
          <Box>
            <Typography variant="h6" gutterBottom>
              Review Donation Details
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Please review the information before submitting
            </Typography>

            {selectedDonor && (
              <Card sx={{ mb: 3 }}>
                <CardContent>
                  <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                    Donor Information
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={6}>
                      <Typography variant="body2" color="text.secondary">
                        Name
                      </Typography>
                      <Typography variant="body1">{selectedDonor.fullName}</Typography>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <Typography variant="body2" color="text.secondary">
                        Donor Code
                      </Typography>
                      <Typography variant="body1">{selectedDonor.donorCode}</Typography>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <Typography variant="body2" color="text.secondary">
                        Blood Group
                      </Typography>
                      <Typography variant="body1">{donationForm.bloodGroup}</Typography>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <Typography variant="body2" color="text.secondary">
                        Age
                      </Typography>
                      <Typography variant="body1">{getAge(selectedDonor.dateOfBirth)}</Typography>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            )}

            <Card sx={{ mb: 3 }}>
              <CardContent>
                <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                  Donation Information
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <Typography variant="body2" color="text.secondary">
                      Blood Group
                    </Typography>
                    <Typography variant="body1">{donationForm.bloodGroup}</Typography>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Typography variant="body2" color="text.secondary">
                      Quantity
                    </Typography>
                    <Typography variant="body1">{donationForm.quantityMl} ml</Typography>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Typography variant="body2" color="text.secondary">
                      Donation Date
                    </Typography>
                    <Typography variant="body1">
                      {new Date(donationForm.donationDate).toLocaleDateString()}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Typography variant="body2" color="text.secondary">
                      Expiry Date
                    </Typography>
                    <Typography variant="body1">
                      {new Date(donationForm.expiryDate).toLocaleDateString()}
                    </Typography>
                  </Grid>
                  {donationForm.remarks && (
                    <Grid item xs={12}>
                      <Typography variant="body2" color="text.secondary">
                        Remarks
                      </Typography>
                      <Typography variant="body1">{donationForm.remarks}</Typography>
                    </Grid>
                  )}
                </Grid>
              </CardContent>
            </Card>

            <Alert severity="info" icon={<InfoIcon />}>
              Recording this donation will automatically update the blood inventory and donor records.
            </Alert>
          </Box>
        );

      case 4:
        return (
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <CheckIcon sx={{ fontSize: 80, color: 'success.main', mb: 3 }} />
            <Typography variant="h4" fontWeight="bold" gutterBottom>
              Donation Recorded Successfully
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
              The donation has been recorded and the inventory has been updated.
            </Typography>
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate('/staff/donations/history')}
              startIcon={<BloodtypeIcon />}
            >
              View Donation History
            </Button>
          </Box>
        );

      default:
        return null;
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Record Blood Donation
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
        Follow the steps to record a new blood donation
      </Typography>

      <Paper sx={{ p: 3 }}>
        <Stepper activeStep={activeStep} orientation="vertical">
          {steps.map((step, index) => (
            <Step key={step.label}>
              <StepLabel>{step.label}</StepLabel>
              <StepContent>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  {step.description}
                </Typography>
                <Box sx={{ mb: 3 }}>{renderStepContent(index)}</Box>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  {index > 0 && index < 4 && (
                    <Button
                      variant="outlined"
                      onClick={handleBack}
                      startIcon={<BackIcon />}
                      disabled={loading}
                    >
                      Back
                    </Button>
                  )}
                  {index < 3 && (
                    <Button
                      variant="contained"
                      onClick={handleNext}
                      disabled={loading || (index === 0 && searchResults.length === 0)}
                      endIcon={<NextIcon />}
                    >
                      {index === 3 ? 'Submit' : 'Next'}
                    </Button>
                  )}
                  {index === 3 && (
                    <Button
                      variant="contained"
                      color="success"
                      onClick={handleSubmit}
                      disabled={loading}
                      startIcon={<SaveIcon />}
                    >
                      Record Donation
                    </Button>
                  )}
                </Box>
              </StepContent>
            </Step>
          ))}
        </Stepper>
      </Paper>
    </Box>
  );
};

export default RecordDonationPage;
