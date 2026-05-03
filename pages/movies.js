import { useCallback, useEffect, useState } from 'react';
import { Alert, Container, Grid, Skeleton, Stack, TextField, Typography } from '@mui/material';
import MovieCard from '../components/MovieCard';
import { apiRequest } from '../lib/clientApi';

export default function Movies() {
  const [movies, setMovies] = useState([]);
  const [collection, setCollection] = useState({ favorites: [], watchlist: [] });
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadMovies = useCallback(async (search = query) => {
    setLoading(true);
    setError('');
    try {
      const data = await apiRequest(`/api/movies?query=${encodeURIComponent(search)}`);
      setMovies(data.movies);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [query]);

  const loadCollection = async () => {
    try {
      const data = await apiRequest('/api/me/collection');
      setCollection(data);
    } catch {
      setCollection({ favorites: [], watchlist: [] });
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => loadMovies(query), 350);
    return () => clearTimeout(timer);
  }, [loadMovies, query]);

  useEffect(() => {
    loadCollection();
  }, []);

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Stack spacing={3}>
        <Typography variant="h3" component="h1" fontWeight={800}>
          Movies
        </Typography>
        <TextField fullWidth label="Live search movies" value={query} onChange={(event) => setQuery(event.target.value)} />
        {error && <Alert severity="error">{error}</Alert>}
        {loading ? (
          <Grid container spacing={3}>
            {Array.from({ length: 8 }, (_, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Skeleton variant="rectangular" sx={{ aspectRatio: '2 / 3', borderRadius: 2 }} />
              </Grid>
            ))}
          </Grid>
        ) : movies.length === 0 ? (
          <Alert severity="info">No movies found.</Alert>
        ) : (
          <Grid container spacing={3}>
            {movies.map((movie) => (
              <Grid item xs={12} sm={6} md={3} key={movie.id}>
                <MovieCard movie={movie} collection={collection} onChanged={loadCollection} />
              </Grid>
            ))}
          </Grid>
        )}
      </Stack>
    </Container>
  );
}
