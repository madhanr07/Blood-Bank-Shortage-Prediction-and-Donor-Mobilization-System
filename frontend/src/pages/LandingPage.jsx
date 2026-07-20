import React from 'react'
import { Container, Box, Typography, Button, Card, CardContent, Grid } from '@mui/material'
import { Bloodtype, LocalHospital, People, HealthAndSafety } from '@mui/icons-material'
import { useNavigate } from 'react-router-dom'

const LandingPage = () => {
  const navigate = useNavigate()

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Bloodtype sx={{ fontSize: 80, color: 'primary.main', mb: 2 }} />
          <Typography variant="h1" component="h1" gutterBottom color="primary">
            Blood Bank Management System
          </Typography>
          <Typography variant="h5" color="text.secondary" paragraph>
            Shortage Prediction and Intelligent Donor Mobilization
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto', mt: 2 }}>
            A modern healthcare solution for managing blood bank operations, donor registrations,
            and intelligent blood shortage prediction using artificial intelligence.
          </Typography>
        </Box>

        <Grid container spacing={4} sx={{ mb: 8 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: '100%', textAlign: 'center', p: 2 }}>
              <CardContent>
                <LocalHospital sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                <Typography variant="h6" gutterBottom>
                  Hospital Management
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Efficient blood inventory management and hospital request processing
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: '100%', textAlign: 'center', p: 2 }}>
              <CardContent>
                <People sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                <Typography variant="h6" gutterBottom>
                  Donor Portal
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Easy donor registration and profile management
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: '100%', textAlign: 'center', p: 2 }}>
              <CardContent>
                <HealthAndSafety sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                <Typography variant="h6" gutterBottom>
                  AI-Powered Prediction
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Machine learning for blood shortage forecasting
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: '100%', textAlign: 'center', p: 2 }}>
              <CardContent>
                <Bloodtype sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                <Typography variant="h6" gutterBottom>
                  Smart Notifications
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Intelligent donor mobilization during emergencies
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Box sx={{ textAlign: 'center', mt: 4 }}>
          <Typography variant="h4" gutterBottom color="primary">
            Get Started
          </Typography>
          <Box sx={{ display: 'flex', gap: 3, justifyContent: 'center', mt: 3, flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate('/hospital/login')}
              sx={{ minWidth: 200 }}
            >
              Hospital Login
            </Button>
            <Button
              variant="outlined"
              size="large"
              onClick={() => navigate('/donor/login')}
              sx={{ minWidth: 200 }}
            >
              Donor Login
            </Button>
            <Button
              variant="text"
              size="large"
              onClick={() => navigate('/donor/register')}
              sx={{ minWidth: 200 }}
            >
              Register as Donor
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

export default LandingPage
