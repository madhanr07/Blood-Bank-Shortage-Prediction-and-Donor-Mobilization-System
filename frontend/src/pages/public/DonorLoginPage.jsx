import React, { useState } from 'react';
import {
  Box,
  Container,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Alert,
  CircularProgress,
  IconButton,
  InputAdornment,
  Link,
  Divider,
  useTheme,
  alpha,
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  Bloodtype,
  ArrowBack,
  VolunteerActivism,
  CheckCircle,
  Cancel,
  Schedule,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const DonorLoginPage = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [verificationStatus, setVerificationStatus] = useState(null);
  const [rejectionReason, setRejectionReason] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError('');
    setVerificationStatus(null);
    setRejectionReason('');
  };

  const handleTogglePassword = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setVerificationStatus(null);
    setRejectionReason('');

    // Validation
    if (!formData.email || !formData.email.includes('@')) {
      setError('Please enter a valid email address');
      return;
    }

    if (!formData.password || formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      const result = await login(formData.email, formData.password, 'donor');

      if (result.success) {
        // Login successful - redirect to donor area (will be dashboard in future)
        navigate('/donor/dashboard');
      } else {
        // Handle specific error messages
        const errorMsg = result.error.toLowerCase();
        
        if (errorMsg.includes('not verified') || errorMsg.includes('pending')) {
          setVerificationStatus('PENDING');
          setError('Your registration is currently under verification by the blood bank staff. You will be able to log in once your account has been approved.');
        } else if (errorMsg.includes('rejected')) {
          setVerificationStatus('REJECTED');
          // Try to extract rejection reason if present
          const reasonMatch = errorMsg.match(/reason[:\s]+(.+)/i);
          if (reasonMatch && reasonMatch[1]) {
            setRejectionReason(reasonMatch[1].trim());
          }
          setError('Your registration was not approved by the blood bank staff.');
        } else if (errorMsg.includes('not active')) {
          setVerificationStatus('INACTIVE');
          setError('Your account has been deactivated. Please contact the blood bank for assistance.');
        } else {
          setError('Incorrect email or password. Please try again.');
        }
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handleBackToHome = () => {
    navigate('/');
  };

  const handleRegister = () => {
    navigate('/register');
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: alpha(theme.palette.primary.main, 0.03),
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        py: 4,
      }}
    >
      <Container maxWidth="sm">
        <Card
          sx={{
            boxShadow: 3,
            borderRadius: 3,
            overflow: 'visible',
          }}
        >
          {/* Header Section */}
          <Box
            sx={{
              bgcolor: 'error.main',
              py: 4,
              px: 3,
              textAlign: 'center',
              position: 'relative',
            }}
          >
            <IconButton
              onClick={handleBackToHome}
              sx={{
                position: 'absolute',
                left: 16,
                top: 16,
                color: 'white',
              }}
            >
              <ArrowBack />
            </IconButton>
            
            <VolunteerActivism
              sx={{
                fontSize: 64,
                color: 'white',
                mb: 2,
              }}
            />
            <Typography
              variant="h4"
              component="h1"
              sx={{
                color: 'white',
                fontWeight: 700,
                mb: 1,
              }}
            >
              Donor Login
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: alpha('#ffffff', 0.9),
              }}
            >
              Welcome back, hero! Log in to access your donor portal.
            </Typography>
          </Box>

          <CardContent sx={{ p: 4 }}>
            {/* Status Messages */}
            {verificationStatus === 'PENDING' && (
              <Alert
                severity="info"
                icon={<Schedule />}
                sx={{ mb: 3, borderRadius: 2 }}
              >
                <Typography variant="body2" fontWeight="bold">
                  Account Awaiting Verification
                </Typography>
                <Typography variant="body2">
                  Your registration is currently under verification by the blood bank staff. 
                  You will be able to log in once your account has been approved.
                </Typography>
              </Alert>
            )}

            {verificationStatus === 'REJECTED' && (
              <Alert
                severity="error"
                icon={<Cancel />}
                sx={{ mb: 3, borderRadius: 2 }}
              >
                <Typography variant="body2" fontWeight="bold">
                  Registration Not Approved
                </Typography>
                <Typography variant="body2">
                  Your registration was not approved by the blood bank staff.
                  {rejectionReason && (
                    <>
                      <br />
                      <strong>Reason:</strong> {rejectionReason}
                    </>
                  )}
                  <br />
                  Please contact the blood bank for further assistance.
                </Typography>
              </Alert>
            )}

            {verificationStatus === 'INACTIVE' && (
              <Alert
                severity="warning"
                icon={<Cancel />}
                sx={{ mb: 3, borderRadius: 2 }}
              >
                <Typography variant="body2" fontWeight="bold">
                  Account Deactivated
                </Typography>
                <Typography variant="body2">
                  Your account has been deactivated. Please contact the blood bank for assistance.
                </Typography>
              </Alert>
            )}

            {error && !verificationStatus && (
              <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
                {error}
              </Alert>
            )}

            {/* Login Form */}
            <Box component="form" onSubmit={handleSubmit}>
              <TextField
                fullWidth
                label="Email Address"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                autoFocus
                required
                sx={{ mb: 3 }}
                disabled={loading}
              />

              <TextField
                fullWidth
                label="Password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={handleChange}
                autoComplete="current-password"
                required
                sx={{ mb: 2 }}
                disabled={loading}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={handleTogglePassword}
                        edge="end"
                        disabled={loading}
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  mb: 3,
                }}
              >
                <Link
                  component="button"
                  variant="body2"
                  onClick={(e) => {
                    e.preventDefault();
                    // TODO: Implement forgot password
                    setError('Password reset feature coming soon. Please contact the blood bank.');
                  }}
                  sx={{
                    color: 'primary.main',
                    textDecoration: 'none',
                    '&:hover': {
                      textDecoration: 'underline',
                    },
                  }}
                >
                  Forgot Password?
                </Link>
              </Box>

              <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                disabled={loading}
                sx={{
                  py: 1.5,
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  bgcolor: 'error.main',
                  '&:hover': {
                    bgcolor: 'error.dark',
                  },
                  '&:disabled': {
                    bgcolor: 'error.main',
                  },
                }}
              >
                {loading ? (
                  <CircularProgress size={24} sx={{ color: 'white' }} />
                ) : (
                  'Login as Donor'
                )}
              </Button>
            </Box>

            <Divider sx={{ my: 3 }} />

            {/* Register Link */}
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Not a registered donor yet?
              </Typography>
              <Button
                variant="outlined"
                color="primary"
                onClick={handleRegister}
                sx={{
                  borderRadius: 2,
                  textTransform: 'none',
                  fontWeight: 600,
                }}
              >
                Register as a Donor
              </Button>
            </Box>

            {/* Trust Indicators */}
            <Box
              sx={{
                mt: 3,
                pt: 3,
                borderTop: 1,
                borderColor: 'divider',
                display: 'flex',
                justifyContent: 'center',
                gap: 3,
                flexWrap: 'wrap',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <CheckCircle sx={{ fontSize: 16, color: 'success.main' }} />
                <Typography variant="caption" color="text.secondary">
                  Secure Login
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <CheckCircle sx={{ fontSize: 16, color: 'success.main' }} />
                <Typography variant="caption" color="text.secondary">
                  Verified Donors
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <CheckCircle sx={{ fontSize: 16, color: 'success.main' }} />
                <Typography variant="caption" color="text.secondary">
                  24/7 Access
                </Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>

        {/* Help Text */}
        <Box sx={{ mt: 3, textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            Need help? Contact your blood bank for assistance.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default DonorLoginPage;
