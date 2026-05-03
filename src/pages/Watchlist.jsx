import { Alert, Stack, Typography } from '@mui/material';
import PlaylistAddIcon from '@mui/icons-material/PlaylistAdd';
import MovieGrid from '../components/MovieGrid.jsx';
import PageContainer from '../components/PageContainer.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useWatchlist } from '../hooks/useWatchlist.js';

export default function Watchlist() {
  const { watchlist, removeFromWatchlist } = useWatchlist();
  const { t } = useLanguage();

  return (
    <PageContainer>
      <Stack spacing={3}>
        <Stack spacing={1}>
          <Typography variant="h3" component="h1" fontWeight={800}>
            {t('navWatchlist')}
          </Typography>
          <Typography color="text.secondary">{t('watchlistIntro')}</Typography>
        </Stack>

        {watchlist.length === 0 ? (
          <Alert icon={<PlaylistAddIcon />} severity="info">
            {t('emptyWatchlist')}
          </Alert>
        ) : (
          <MovieGrid movies={watchlist} onRemoveWatchlist={removeFromWatchlist} />
        )}
      </Stack>
    </PageContainer>
  );
}
