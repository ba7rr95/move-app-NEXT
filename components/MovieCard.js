import { useState } from 'react';
import { useRouter } from 'next/router';
import { Button, Card, CardActions, CardContent, CardMedia, Chip, IconButton, Stack, Typography } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import EditIcon from '@mui/icons-material/Edit';
import { apiRequest } from '../lib/clientApi';
import { useAuth } from './AuthContext';

export default function MovieCard({ movie, collection, onChanged }) {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const [busy, setBusy] = useState(false);

  const isFavorite = collection?.favorites?.some((item) => item.movieId === movie.id);
  const isWatchlist = collection?.watchlist?.some((item) => item.movieId === movie.id);

  const toggleCollection = async (type) => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    setBusy(true);
    try {
      await apiRequest('/api/me/collection', { method: 'POST', body: JSON.stringify({ type, movie }) });
      onChanged?.();
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', transition: '180ms', '&:hover': { transform: 'translateY(-4px)', boxShadow: 8 } }}>
      <CardMedia
        component="img"
        image={movie.posterUrl}
        alt={movie.title}
        onClick={() => router.push(`/movie/${movie.id}`)}
        sx={{ aspectRatio: '2 / 3', objectFit: 'cover', cursor: 'pointer' }}
      />
      <CardContent sx={{ flexGrow: 1, cursor: 'pointer' }} onClick={() => router.push(`/movie/${movie.id}`)}>
        <Stack direction="row" justifyContent="space-between" spacing={1}>
          <Typography variant="h6" noWrap>
            {movie.title}
          </Typography>
          <Chip size="small" color="primary" label={Number(movie.vote_average || 0).toFixed(1)} />
        </Stack>
        <Typography color="text.secondary" variant="body2" sx={{ mt: 1, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {movie.overview}
        </Typography>
      </CardContent>
      <CardActions sx={{ justifyContent: 'space-between', px: 2, pb: 2 }}>
        <IconButton disabled={busy} color={isFavorite ? 'secondary' : 'default'} onClick={() => toggleCollection('favorites')}>
          {isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
        </IconButton>
        <Stack direction="row" spacing={1}>
          {isAuthenticated && (
            <IconButton onClick={() => router.push(`/edit-movie/${movie.id}`)}>
              <EditIcon />
            </IconButton>
          )}
          <Button disabled={busy} variant={isWatchlist ? 'outlined' : 'contained'} onClick={() => toggleCollection('watchlist')}>
            {isWatchlist ? 'Remove' : 'Watchlist'}
          </Button>
        </Stack>
      </CardActions>
    </Card>
  );
}
