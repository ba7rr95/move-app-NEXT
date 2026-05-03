import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Alert,
  Box,
  Button,
  Chip,
  Grid,
  Paper,
  Skeleton,
  Stack,
  Typography,
} from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import MovieCard from '../components/MovieCard.jsx';
import PageContainer from '../components/PageContainer.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { movieService } from '../services/movieService.js';

export default function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;

    const loadDetails = async () => {
      setLoading(true);
      setError('');

      try {
        const details = await movieService.getMovieDetails(id);
        if (!ignore) setMovie(details);
      } catch (err) {
        if (!ignore) setError(err.response?.data?.status_message || t('unableLoadDetails'));
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    loadDetails();
    return () => {
      ignore = true;
    };
  }, [id, t]);

  if (loading) {
    return (
      <PageContainer>
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Skeleton variant="rectangular" sx={{ width: '100%', aspectRatio: '2 / 3', borderRadius: 2 }} />
          </Grid>
          <Grid item xs={12} md={8}>
            <Stack spacing={2}>
              <Skeleton variant="text" width="70%" height={64} />
              <Skeleton variant="text" width="35%" />
              <Skeleton variant="rectangular" height={180} sx={{ borderRadius: 2 }} />
            </Stack>
          </Grid>
        </Grid>
      </PageContainer>
    );
  }

  if (error) {
    return (
      <PageContainer>
        <Alert severity="error">{error}</Alert>
      </PageContainer>
    );
  }

  if (!movie) {
    return (
      <PageContainer>
        <Alert severity="info">{t('movieNotFound')}</Alert>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <Button startIcon={<ArrowBackIcon />} onClick={() => navigate(-1)} sx={{ mb: 2 }}>
        {t('back')}
      </Button>
      <Paper sx={{ p: { xs: 2, md: 4 } }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <MovieCard movie={movie} compactActions />
          </Grid>
          <Grid item xs={12} md={8}>
            <Stack spacing={2.5}>
              <Box>
                <Typography variant="h3" component="h1" fontWeight={800}>
                  {movie.title}
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mt: 1.5 }}>
                  <Chip color="primary" icon={<StarIcon />} label={`${Number(movie.vote_average || 0).toFixed(1)} / 10`} />
                  {movie.release_date && <Chip icon={<CalendarMonthIcon />} label={movie.release_date} />}
                </Stack>
              </Box>

              <Typography variant="h6" color="text.secondary" lineHeight={1.7}>
                {movie.overview || t('noDescription')}
              </Typography>

              {movie.genres?.length > 0 && (
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  {movie.genres.map((genre) => (
                    <Chip key={genre.id || genre.name} label={genre.name} variant="outlined" />
                  ))}
                </Stack>
              )}
            </Stack>
          </Grid>
        </Grid>
      </Paper>
    </PageContainer>
  );
}
