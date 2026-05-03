import { getAuthUser } from '../../../lib/auth';

const toSnapshot = (movie) => ({
  movieId: movie.id,
  sourceId: movie.sourceId,
  title: movie.title,
  overview: movie.overview,
  posterUrl: movie.posterUrl,
  vote_average: movie.vote_average,
  release_date: movie.release_date,
  genres: movie.genres || [],
});

export default async function handler(req, res) {
  const user = await getAuthUser(req);
  if (!user) return res.status(401).json({ message: 'Unauthorized.' });

  if (req.method === 'GET') {
    return res.status(200).json({ favorites: user.favorites || [], watchlist: user.watchlist || [] });
  }

  if (req.method === 'POST') {
    const { type, movie } = req.body;
    if (!['favorites', 'watchlist'].includes(type)) {
      return res.status(400).json({ message: 'Invalid collection type.' });
    }

    const snapshot = toSnapshot(movie);
    const exists = user[type].some((item) => item.movieId === snapshot.movieId);
    user[type] = exists ? user[type].filter((item) => item.movieId !== snapshot.movieId) : [snapshot, ...user[type]];
    await user.save();

    return res.status(200).json({ favorites: user.favorites, watchlist: user.watchlist, action: exists ? 'removed' : 'added' });
  }

  res.setHeader('Allow', ['GET', 'POST']);
  return res.status(405).json({ message: `Method ${req.method} not allowed.` });
}
