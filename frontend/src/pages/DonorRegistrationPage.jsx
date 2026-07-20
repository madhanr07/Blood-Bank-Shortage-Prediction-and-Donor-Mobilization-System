import React from 'react'
import { Container, Box, Card, CardContent, TextField, Button, Typography, Link, MenuItem } from '@mui/material'
import { Bloodtype } from '@mui/icons-material'
import { useNavigate } from 'react-router-dom'

const DonorRegistrationPage = () => {
  const navigate = useNavigate()

  const handleRegister = (e) => {
    e.preventDefault()
  }

  const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', display: 'flex', alignItems: 'center', py: 8 }}>
      <Container maxWidth="md">
        <Card sx={{ boxShadow: 3, borderRadius: 3 }}>
          <CardContent sx={{ p: 4 }}>
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <Bloodtype sx={{ fontSize: 64, color: 'primary.main', mb: 2 }} />
              <Typography variant="h4" component="h1" gutterBottom color="primary">
                Donor Registration
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Join our community of life-saving donors
              </Typography>
            </Box>

            <Box component="form" onSubmit={handleRegister} sx={{ mt: 2 }}>
              <TextField
                fullWidth
                label="Full Name"
                variant="outlined"
                margin="normal"
                required
              />
              <TextField
                fullWidth
                label="Email"
                type="email"
                variant="outlined"
                margin="normal"
                required
              />
              <TextField
                fullWidth
                label="Phone Number"
                type="tel"
                variant="outlined"
                margin="normal"
                required
              />
              <TextField
                fullWidth
                label="Date of Birth"
                type="date"
                variant="outlined"
                margin="normal"
                required
                InputLabelProps={{ shrink: true }}
              />
              <TextField
                fullWidth
                select
                label="Blood Type"
                variant="outlined"
                margin="normal"
                required
              >
                {bloodTypes.map((type) => (
                  <MenuItem key={type} value={type}>
                    {type}
                  </MenuItem>
                ))}
              </TextField>
              <TextField
                fullWidth
                label="Address"
                variant="outlined"
                margin="normal"
                multiline
                rows={2}
                required
              />
              <TextField
                fullWidth
                label="Password"
                type="password"
                variant="outlined"
                margin="normal"
                required
              />
              <TextField
                fullWidth
                label="Confirm Password"
                type="password"
                variant="outlined"
                margin="normal"
                required
              />
              <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                sx={{ mt: 3, mb: 2 }}
              >
                Register
              </Button>
            </Box>

            <Box sx={{ textAlign: 'center', mt: 3 }}>
              <Typography variant="body2" color="text.secondary">
                Already have an account?{' '}
                <Link
                  component="button"
                  variant="body2"
                  onClick={() => navigate('/donor/login')}
                  sx={{ cursor: 'pointer' }}
                >
                  Login here
                </Link>
              </Typography>
              <Box sx={{ mt: 1 }}>
                <Link
                  component="button"
                  variant="body2"
                  onClick={() => navigate('/')}
                  sx={{ cursor: 'pointer' }}
                >
                  Back to Home
                </Link>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </Box>
  )
}

export default DonorRegistrationPage
