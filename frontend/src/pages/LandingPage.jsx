import React from 'react';
import { Container, Box, Typography, Button, Card, CardContent, Grid, Fade, Chip } from '@mui/material';
import { Bloodtype, AdminPanelSettings, Badge, PersonAdd, Login, VolunteerActivism } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();

  const actionCards = [
    {
      title: 'Admin Login',
      description: 'Access admin dashboard for system management',
      icon: <AdminPanelSettings sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />,
      path: '/admin/login',
      variant: 'contained',
      color: 'primary',
    },
    {
      title: 'Staff Login',
      description: 'Staff portal for blood bank operations',
      icon: <Badge sx={{ fontSize: 48, color: 'secondary.main', mb: 2 }} />,
      path: '/staff/login',
      variant: 'outlined',
      color: 'secondary',
    },
    {
      title: 'Donor Register',
      description: 'Register as a new blood donor',
      icon: <PersonAdd sx={{ fontSize: 48, color: 'success.main', mb: 2 }} />,
      path: '/register',
      variant: 'outlined',
      color: 'success',
    },
    {
      title: 'Donor Login',
      description: 'Access donor portal and profile',
      icon: <Login sx={{ fontSize: 48, color: 'info.main', mb: 2 }} />,
      path: '/donor/login',
      variant: 'outlined',
      color: 'info',
    },
  ];

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Fade in={true} timeout={1000}>
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Bloodtype sx={{ fontSize: 80, color: 'primary.main', mb: 2 }} />
            <Typography variant="h1" component="h1" gutterBottom color="primary" fontWeight="bold">
              Blood Bank Management System
            </Typography>
            <Typography variant="h5" color="text.secondary" paragraph sx={{ mb: 3 }}>
              Shortage Prediction and Intelligent Donor Mobilization
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto', lineHeight: 1.8 }}>
              A modern healthcare solution for managing blood bank operations, donor registrations,
              and intelligent blood shortage prediction using artificial intelligence.
            </Typography>
            
            <Box sx={{ mt: 4 }}>
              <Button
                variant="contained"
                size="large"
                onClick={() => navigate('/register')}
                startIcon={<VolunteerActivism />}
                sx={{
                  px: 4,
                  py: 1.5,
                  fontSize: '1.1rem',
                  bgcolor: 'error.main',
                  '&:hover': { bgcolor: 'error.dark' },
                }}
              >
                Become a Donor
              </Button>
              <Chip
                label="Join 1000+ donors"
                sx={{ ml: 2, bgcolor: 'success.light', color: 'success.dark' }}
              />
            </Box>
          </Box>
        </Fade>

        <Fade in={true} timeout={1500}>
          <Grid container spacing={4} sx={{ mb: 8 }}>
            {actionCards.map((card, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card
                  sx={{
                    height: '100%',
                    textAlign: 'center',
                    p: 3,
                    transition: 'transform 0.3s, box-shadow 0.3s',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: 6,
                    },
                  }}
                >
                  <CardContent>
                    {card.icon}
                    <Typography variant="h6" gutterBottom fontWeight="bold">
                      {card.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      {card.description}
                    </Typography>
                    <Button
                      variant={card.variant}
                      color={card.color}
                      onClick={() => navigate(card.path)}
                      sx={{ minWidth: 140 }}
                    >
                      {card.title.includes('Login') ? 'Login' : card.title.includes('Register') ? 'Register' : 'Access'}
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Fade>

        <Fade in={true} timeout={2000}>
          <Box sx={{ textAlign: 'center', mt: 4, p: 4, bgcolor: 'background.paper', borderRadius: 2 }}>
            <Typography variant="h4" gutterBottom color="primary" fontWeight="bold">
              Save Lives, Donate Blood
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Every donation can save up to 3 lives. Join our community of heroes today.
            </Typography>
          </Box>
        </Fade>
      </Container>
    </Box>
  );
};

export default LandingPage;
