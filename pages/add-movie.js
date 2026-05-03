import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { Alert, Container, Paper, Stack, Typography } from '@mui/material';
import MovieForm from '../components/MovieForm';
import { useAuth } from '../components/AuthContext';
import { apiRequest } from '../lib/clientApi';

export default function AddMovie() {
  const router = useRouter();
  const { ready, isAuthenticated } = useAuth();
  const [error, setError] = useState('');

  useEffect(() => {
    if (ready && !isAuthenticated) router.push('/login');
  }, [ready, isAuthenticated, router]);

  const submitMovie = async (values) => {
    try {
      const data = await apiRequest('/api/movies', { method: 'POST', body: JSON.stringify(values) });
      router.push(`/movie/${data.movie.id}`);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ py: 6 }}>
      <Paper sx={{ p: 4 }}>
        <Stack spacing={3}>
          <Typography variant="h3" fontWeight={800}>
            Add Movie
          </Typography>
          {error && <Alert severity="error">{error}</Alert>}
          <MovieForm onSubmit={submitMovie} />
        </Stack>
      </Paper>
    </Container>
  );
}
