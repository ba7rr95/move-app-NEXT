import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Alert, Paper, Skeleton, Stack, Typography } from '@mui/material';
import MovieForm from '../components/MovieForm.jsx';
import PageContainer from '../components/PageContainer.jsx';
import { useCollection } from '../context/CollectionContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useMovies } from '../context/MovieContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { movieService } from '../services/movieService.js';

const mapMovieToForm = (movie) => ({
  title: movie.title || '',
  description: movie.overview || '',
  imageUrl: movie.posterUrl || movie.poster_path || '',
  rating: String(movie.vote_average ?? ''),
});

export default function EditMovie() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { updateMovie } = useMovies();
  const { updateMovieInCollections } = useCollection();
  const { t } = useLanguage();
  const { showToast } = useToast();
  const [initialValues, setInitialValues] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;

    const loadMovie = async () => {
      setLoading(true);
      setError('');

      try {
        const movie = await movieService.getMovieDetails(id);
        if (!ignore) setInitialValues(mapMovieToForm(movie));
      } catch (err) {
        if (!ignore) setError(err.message || t('unableLoadMovie'));
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    loadMovie();
    return () => {
      ignore = true;
    };
  }, [id, t]);

  const submitEdit = async (values) => {
    try {
      const updatedMovie = await updateMovie(id, values);
      updateMovieInCollections(updatedMovie);
      navigate(`/movie/${id}`);
    } catch (err) {
      showToast(err.message || t('unableUpdateMovie'), 'error');
      throw err;
    }
  };

  return (
    <PageContainer sx={{ maxWidth: 760 }}>
      <Paper sx={{ p: { xs: 3, md: 4 } }}>
        <Stack spacing={3}>
          <Stack spacing={1}>
            <Typography variant="h3" component="h1" fontWeight={800}>
              {t('editMovieTitle')}
            </Typography>
            <Typography color="text.secondary">{t('editMovieIntro')}</Typography>
          </Stack>

          {loading && (
            <Stack spacing={2}>
              <Skeleton variant="rectangular" height={56} sx={{ borderRadius: 1 }} />
              <Skeleton variant="rectangular" height={120} sx={{ borderRadius: 1 }} />
              <Skeleton variant="rectangular" height={56} sx={{ borderRadius: 1 }} />
              <Skeleton variant="rectangular" height={56} sx={{ borderRadius: 1 }} />
            </Stack>
          )}

          {!loading && error && <Alert severity="error">{error}</Alert>}
          {!loading && !error && initialValues && (
            <MovieForm key={id} initialValues={initialValues} onSubmit={submitEdit} submitLabel={t('updateMovie')} />
          )}
        </Stack>
      </Paper>
    </PageContainer>
  );
}
