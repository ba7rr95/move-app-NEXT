import { Alert, Stack, Typography } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import MovieGrid from '../components/MovieGrid.jsx';
import PageContainer from '../components/PageContainer.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useFavorites } from '../hooks/useFavorites.js';

export default function Favorites() {
  const { favorites, removeFavorite } = useFavorites();
  const { t } = useLanguage();

  return (
    <PageContainer>
      <Stack spacing={3}>
        <Stack spacing={1}>
          <Typography variant="h3" component="h1" fontWeight={800}>
            {t('navFavorites')}
          </Typography>
          <Typography color="text.secondary">{t('favoritesIntro')}</Typography>
        </Stack>

        {favorites.length === 0 ? (
          <Alert icon={<FavoriteIcon />} severity="info">
            {t('noFavorites')}
          </Alert>
        ) : (
          <MovieGrid movies={favorites} onRemoveFavorite={removeFavorite} />
        )}
      </Stack>
    </PageContainer>
  );
}
