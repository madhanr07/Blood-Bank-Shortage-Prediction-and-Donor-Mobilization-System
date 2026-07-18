import { useEffect, useState } from 'react';
import { Box, Typography, CircularProgress, Container } from '@mui/material';
import api from '../services/api';

const Home = () => {
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const testConnection = async () => {
      try {
        const response = await api.get('/test');
        if (response.data.success) {
          setMessage('Backend Connected Successfully');
        } else {
          setError('Backend connection failed');
        }
      } catch (err) {
        setError('Failed to connect to backend');
        console.error('API Error:', err);
      } finally {
        setLoading(false);
      }
    };

    testConnection();
  }, []);

  return (
    <Container maxWidth="md">
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          gap: 3,
        }}
      >
        <Typography variant="h4" component="h1" gutterBottom>
          Blood Bank System
        </Typography>
        
        {loading && <CircularProgress />}
        
        {error && (
          <Typography variant="h6" color="error">
            {error}
          </Typography>
        )}
        
        {message && (
          <Typography variant="h6" color="success.main">
            {message}
          </Typography>
        )}
      </Box>
    </Container>
  );
};

export default Home;
