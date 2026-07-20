import React from 'react'
import { Container, Box, Typography, Button } from '@mui/material'
import { ErrorOutline } from '@mui/icons-material'
import { useNavigate } from 'react-router-dom'

const NotFoundPage = () => {
  const navigate = useNavigate()

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', display: 'flex', alignItems: 'center', py: 8 }}>
      <Container maxWidth="md" sx={{ textAlign: 'center' }}>
        <ErrorOutline sx={{ fontSize: 120, color: 'primary.main', mb: 4 }} />
        <Typography variant="h1" component="h1" gutterBottom color="primary">
          404
        </Typography>
        <Typography variant="h4" gutterBottom>
          Page Not Found
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph sx={{ mb: 4 }}>
          The page you are looking for does not exist or has been moved.
        </Typography>
        <Button
          variant="contained"
          size="large"
          onClick={() => navigate('/')}
        >
          Go to Home
        </Button>
      </Container>
    </Box>
  )
}

export default NotFoundPage
