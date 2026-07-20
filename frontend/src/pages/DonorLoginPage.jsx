import React from 'react'
import { Container, Box, Card, CardContent, TextField, Button, Typography, Link } from '@mui/material'
import { Bloodtype } from '@mui/icons-material'
import { useNavigate } from 'react-router-dom'

const DonorLoginPage = () => {
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', display: 'flex', alignItems: 'center', py: 8 }}>
      <Container maxWidth="sm">
        <Card sx={{ boxShadow: 3, borderRadius: 3 }}>
          <CardContent sx={{ p: 4 }}>
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <Bloodtype sx={{ fontSize: 64, color: 'primary.main', mb: 2 }} />
              <Typography variant="h4" component="h1" gutterBottom color="primary">
                Donor Login
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Access your donor portal and donation history
              </Typography>
            </Box>

            <Box component="form" onSubmit={handleLogin} sx={{ mt: 2 }}>
              <TextField
                fullWidth
                label="Email"
                type="email"
                variant="outlined"
                margin="normal"
                required
                autoFocus
              />
              <TextField
                fullWidth
                label="Password"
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
                Sign In
              </Button>
            </Box>

            <Box sx={{ textAlign: 'center', mt: 3 }}>
              <Typography variant="body2" color="text.secondary">
                Don't have an account?{' '}
                <Link
                  component="button"
                  variant="body2"
                  onClick={() => navigate('/donor/register')}
                  sx={{ cursor: 'pointer' }}
                >
                  Register here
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

export default DonorLoginPage
