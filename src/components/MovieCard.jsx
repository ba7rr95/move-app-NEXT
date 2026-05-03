import { memo } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Button,
  Card,
  CardActionArea,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import PlaylistAddIcon from '@mui/icons-material/PlaylistAdd';
import PlaylistRemoveIcon from '@mui/icons-material/PlaylistRemove';
import EditIcon from '@mui/icons-material/Edit';
import StarIcon from '@mui/icons-material/Star';
import { useAuth } from '../context/AuthContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useFavorites } from '../hooks/useFavorites.js';
import { useWatchlist } from '../hooks/useWatchlist.js';

function MovieCard({ movie, compactActions = false, onRemoveFavorite, onRemoveWatchlist }) {
  const { isAuthenticated } = useAuth();
  const { t } = useLanguage();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { isInWatchlist, toggleWatchlist } = useWatchlist();
  const imageUrl =
    movie.posterUrl ||
    movie.poster_path ||
    'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=800&q=80';
  const favorite = isFavorite(movie);
  const watchlisted = isInWatchlist(movie);

  const handleFavorite = () => {
    if (favorite && onRemoveFavorite) {
      onRemoveFavorite(movie);
      return;
    }
    toggleFavorite(movie);
  };

  const handleWatchlist = () => {
    if (watchlisted && onRemoveWatchlist) {
      onRemoveWatchlist(movie);
      return;
    }
    toggleWatchlist(movie);
  };

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        transition: 'transform 180ms ease, box-shadow 180ms ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 8,
        },
      }}
    >
      <CardActionArea component={RouterLink} to={`/movie/${movie.id}`} sx={{ flexGrow: 1 }}>
        <CardMedia
          component="img"
          image={imageUrl}
          alt={movie.title}
          sx={{ aspectRatio: '2 / 3', objectFit: 'cover' }}
        />
        <CardContent>
          <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={1}>
            <Tooltip title={movie.title}>
              <Typography variant="h6" noWrap>
                {movie.title}
              </Typography>
            </Tooltip>
            <Chip
              size="small"
              color="primary"
              icon={<StarIcon />}
              label={Number(movie.vote_average || 0).toFixed(1)}
              sx={{ flexShrink: 0 }}
            />
          </Stack>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              mt: 1,
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {movie.overview || t('noDescription')}
          </Typography>
        </CardContent>
      </CardActionArea>

      <CardActions
        sx={{
          justifyContent: 'space-between',
          px: 2,
          pb: 2,
          pt: 0,
          gap: 1,
        }}
      >
        <Tooltip title={favorite ? t('removeFavorite') : t('addFavorite')}>
          <IconButton
            color={favorite ? 'secondary' : 'default'}
            onClick={handleFavorite}
            aria-label={favorite ? t('removeFavorite') : t('addFavorite')}
          >
            {favorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
          </IconButton>
        </Tooltip>
        <Stack direction="row" spacing={1}>
          {isAuthenticated && (
            <Tooltip title={t('editMovie')}>
              <IconButton
                component={RouterLink}
                to={`/edit-movie/${movie.id}`}
                color="inherit"
                aria-label={t('editMovie')}
              >
                <EditIcon />
              </IconButton>
            </Tooltip>
          )}
          <Button
            size="small"
            variant={watchlisted ? 'outlined' : 'contained'}
            startIcon={watchlisted ? <PlaylistRemoveIcon /> : <PlaylistAddIcon />}
            onClick={handleWatchlist}
            sx={{
              minWidth: compactActions ? 44 : 150,
              px: compactActions ? 1 : 1.5,
            }}
          >
            {compactActions ? '' : watchlisted ? t('remove') : t('watchlistButton')}
          </Button>
        </Stack>
      </CardActions>
    </Card>
  );
}

export default memo(MovieCard);
