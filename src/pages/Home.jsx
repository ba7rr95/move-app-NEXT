import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Grid, Stack, Typography, useTheme } from '@mui/material';
import LocalMoviesIcon from '@mui/icons-material/LocalMovies';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import PageContainer from '../components/PageContainer.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

export default function Home() {
  const theme = useTheme();
  const { t } = useLanguage();

  return (
    <PageContainer>
      <Grid container spacing={5} alignItems="center">
        <Grid item xs={12} md={6}>
          <Stack spacing={3}>
            <Typography variant="overline" color="primary" fontWeight={800}>
              {t('homeEyebrow')}
            </Typography>
            <Typography variant="h2" component="h1" sx={{ fontSize: { xs: 40, md: 60 }, lineHeight: 1 }}>
              {t('homeTitle')}
            </Typography>
            <Typography variant="h6" color="text.secondary">
              {t('homeIntro')}
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <Button component={RouterLink} to="/movies" variant="contained" size="large" startIcon={<LocalMoviesIcon />}>
                {t('browseMovies')}
              </Button>
              <Button
                component={RouterLink}
                to="/add-movie"
                variant="outlined"
                size="large"
                startIcon={<AddCircleOutlineIcon />}
              >
                {t('navAddMovie')}
              </Button>
            </Stack>
          </Stack>
        </Grid>
        <Grid item xs={12} md={6}>
          <Box
            component="img"
            src="https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=1200&q=85"
            alt="Movie theater seats"
            sx={{
              width: '100%',
              display: 'block',
              borderRadius: 2,
              boxShadow: theme.shadows[8],
              aspectRatio: '4 / 3',
              objectFit: 'cover',
            }}
          />
        </Grid>
      </Grid>
    </PageContainer>
  );
}
