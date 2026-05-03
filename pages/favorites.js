import { useEffect, useState } from 'react';
import { Alert, Container, Grid, Stack, Typography } from '@mui/material';
import MovieCard from '../components/MovieCard';
import { apiRequest } from '../lib/clientApi';

export default function Favorites() {
  const [collection, setCollection] = useState({ favorites: [], watchlist: [] });
  const [error, setError] = useState('');

  const loadCollection = async () => {
    try {
      setCollection(await apiRequest('/api/me/collection'));
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    loadCollection();
  }, []);

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Stack spacing={3}>
        <Typography variant="h3" fontWeight={800}>
          Favorites
        </Typography>
        {error && <Alert severity="error">Login first to view your favorites.</Alert>}
        {!error && collection.favorites.length === 0 && <Alert severity="info">No favorite movies yet.</Alert>}
        <Grid container spacing={3}>
          {collection.favorites.map((movie) => (
            <Grid item xs={12} sm={6} md={3} key={movie.movieId}>
              <MovieCard movie={{ ...movie, id: movie.movieId }} collection={collection} onChanged={loadCollection} />
            </Grid>
          ))}
        </Grid>
      </Stack>
    </Container>
  );
}
