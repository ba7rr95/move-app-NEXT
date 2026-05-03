import { Grid } from '@mui/material';
import MovieCard from './MovieCard.jsx';

export default function MovieGrid({ movies, onRemoveFavorite, onRemoveWatchlist }) {
  return (
    <Grid container spacing={3}>
      {movies.map((movie) => (
        <Grid item xs={12} sm={6} md={4} lg={3} key={movie.id}>
          <MovieCard movie={movie} onRemoveFavorite={onRemoveFavorite} onRemoveWatchlist={onRemoveWatchlist} />
        </Grid>
      ))}
    </Grid>
  );
}
