import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { Alert, Button, Chip, Container, Grid, Paper, Skeleton, Stack, Typography } from '@mui/material';
import MovieCard from '../../components/MovieCard';
import { apiRequest } from '../../lib/clientApi';

export default function MovieDetails() {
  const router = useRouter();
  const { id } = router.query;
  const [movie, setMovie] = useState(null);
  const [collection, setCollection] = useState({ favorites: [], watchlist: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadCollection = async () => {
    try {
      setCollection(await apiRequest('/api/me/collection'));
    } catch {
      setCollection({ favorites: [], watchlist: [] });
    }
  };

  useEffect(() => {
    if (!id) return;
    const loadMovie = async () => {
      setLoading(true);
      try {
        const data = await apiRequest(`/api/movies/${id}`);
        setMovie(data.movie);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadMovie();
    loadCollection();
  }, [id]);

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Button onClick={() => router.back()} sx={{ mb: 2 }}>
        Back
      </Button>
      {loading ? (
        <Skeleton variant="rectangular" height={420} sx={{ borderRadius: 2 }} />
      ) : error ? (
        <Alert severity="error">{error}</Alert>
      ) : (
        <Paper sx={{ p: { xs: 2, md: 4 } }}>
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <MovieCard movie={movie} collection={collection} onChanged={loadCollection} />
            </Grid>
            <Grid item xs={12} md={8}>
              <Stack spacing={2}>
                <Typography variant="h3" component="h1" fontWeight={800}>
                  {movie.title}
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  <Chip color="primary" label={`${movie.vote_average.toFixed(1)} / 10`} />
                  {movie.release_date && <Chip label={movie.release_date} />}
                </Stack>
                <Typography variant="h6" color="text.secondary" lineHeight={1.7}>
                  {movie.overview}
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  {movie.genres.map((genre) => (
                    <Chip key={genre} label={genre} variant="outlined" />
                  ))}
                </Stack>
              </Stack>
            </Grid>
          </Grid>
        </Paper>
      )}
    </Container>
  );
}
