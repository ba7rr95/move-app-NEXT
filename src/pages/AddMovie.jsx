import { useNavigate } from 'react-router-dom';
import { Paper, Stack, Typography } from '@mui/material';
import MovieForm from '../components/MovieForm.jsx';
import PageContainer from '../components/PageContainer.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useMovies } from '../context/MovieContext.jsx';

export default function AddMovie() {
  const { addMovie } = useMovies();
  const navigate = useNavigate();

  const submitMovie = async (values) => {
    addMovie(values);
    navigate('/movies');
  };

  return (
    <PageContainer sx={{ maxWidth: 760 }}>
      <Paper sx={{ p: { xs: 3, md: 4 } }}>
        <Stack spacing={3}>
          <BoxTitle />
          <MovieForm onSubmit={submitMovie} />
        </Stack>
      </Paper>
    </PageContainer>
  );
}

function BoxTitle() {
  const { t } = useLanguage();
  return (
    <Stack spacing={1}>
      <Typography variant="h3" component="h1" fontWeight={800}>
        {t('navAddMovie')}
      </Typography>
      <Typography color="text.secondary">
        {t('addMovieIntro')}
      </Typography>
    </Stack>
  );
}
