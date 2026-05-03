import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { Alert, Container, Paper, Skeleton, Stack, Typography } from '@mui/material';
import MovieForm from '../../components/MovieForm';
import { useAuth } from '../../components/AuthContext';
import { apiRequest } from '../../lib/clientApi';

const toFormValues = (movie) => ({
  title: movie.title,
  overview: movie.overview,
  posterUrl: movie.posterUrl,
  vote_average: String(movie.vote_average),
  release_date: movie.release_date,
  genres: movie.genres.join(', '),
});

export default function EditMovie() {
  const router = useRouter();
  const { id } = router.query;
  const { ready, isAuthenticated } = useAuth();
  const [movie, setMovie] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (ready && !isAuthenticated) router.push('/login');
  }, [ready, isAuthenticated, router]);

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
  }, [id]);

  const submitMovie = async (values) => {
    try {
      const data = await apiRequest(`/api/movies/${id}`, { method: 'PATCH', body: JSON.stringify(values) });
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
            Edit Movie
          </Typography>
          {error && <Alert severity="error">{error}</Alert>}
          {loading ? <Skeleton variant="rectangular" height={360} /> : <MovieForm initialValues={toFormValues(movie)} onSubmit={submitMovie} submitLabel="Update Movie" />}
        </Stack>
      </Paper>
    </Container>
  );
}
