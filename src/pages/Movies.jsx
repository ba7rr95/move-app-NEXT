import { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Box,
  Pagination,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import MovieGrid from '../components/MovieGrid.jsx';
import MovieSkeletonGrid from '../components/MovieSkeletonGrid.jsx';
import PageContainer from '../components/PageContainer.jsx';
import { useMovies } from '../context/MovieContext.jsx';
import { useDebounce } from '../hooks/useDebounce.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import { movieService } from '../services/movieService.js';

export default function Movies() {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [movies, setMovies] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { customMovies } = useMovies();
  const { t } = useLanguage();
  const debouncedQuery = useDebounce(query, 400);

  useEffect(() => {
    setPage(1);
  }, [debouncedQuery]);

  useEffect(() => {
    let ignore = false;

    const loadMovies = async () => {
      setLoading(true);
      setError('');

      try {
        const data = await movieService.getPopularMovies({ query: debouncedQuery, page });
        if (!ignore) {
          setMovies(data.results);
          setTotalPages(Math.min(data.total_pages || 1, 500));
        }
      } catch (err) {
        if (!ignore) {
          setError(err.response?.data?.status_message || t('unableLoadMovies'));
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadMovies();
    return () => {
      ignore = true;
    };
  }, [debouncedQuery, page, t]);

  const visibleMovies = useMemo(() => {
    const localMatches = customMovies.filter((movie) =>
      movie.title.toLowerCase().includes(debouncedQuery.trim().toLowerCase()),
    );
    return page === 1 ? [...localMatches, ...movies] : movies;
  }, [customMovies, debouncedQuery, movies, page]);

  return (
    <PageContainer>
      <Stack spacing={3}>
        <Box>
          <Typography variant="h3" component="h1" fontWeight={800}>
            {t('navMovies')}
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 1 }}>
            {t('moviesIntro')}
          </Typography>
        </Box>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
          <TextField
            fullWidth
            label={t('liveSearchMovies')}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            InputProps={{
              startAdornment: <SearchIcon color="action" sx={{ mr: 1 }} />,
            }}
          />
        </Stack>

        {loading && <MovieSkeletonGrid />}

        {error && <Alert severity="error">{error}</Alert>}

        {!loading && !error && visibleMovies.length === 0 && <Alert severity="info">{t('noMoviesFound')}</Alert>}

        {!loading && !error && <MovieGrid movies={visibleMovies} />}

        {!loading && !error && totalPages > 1 && (
          <Stack alignItems="center" sx={{ pt: 2 }}>
            <Pagination count={totalPages} page={page} onChange={(_event, value) => setPage(value)} color="primary" />
          </Stack>
        )}
      </Stack>
    </PageContainer>
  );
}
