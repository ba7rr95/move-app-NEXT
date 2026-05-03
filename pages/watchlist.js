import { useEffect, useState } from 'react';
import { Alert, Container, Grid, Stack, Typography } from '@mui/material';
import MovieCard from '../components/MovieCard';
import { apiRequest } from '../lib/clientApi';

export default function Watchlist() {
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
          Watchlist
        </Typography>
        {error && <Alert severity="error">Login first to view your watchlist.</Alert>}
        {!error && collection.watchlist.length === 0 && <Alert severity="info">Your watchlist is empty.</Alert>}
        <Grid container spacing={3}>
          {collection.watchlist.map((movie) => (
            <Grid item xs={12} sm={6} md={3} key={movie.movieId}>
              <MovieCard movie={{ ...movie, id: movie.movieId }} collection={collection} onChanged={loadCollection} />
            </Grid>
          ))}
        </Grid>
      </Stack>
    </Container>
  );
}
