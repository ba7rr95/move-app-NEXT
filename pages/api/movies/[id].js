import dbConnect from '../../../lib/dbConnect';
import { getAuthUser } from '../../../lib/auth';
import { findSeedMovie, normalizeMovie } from '../../../lib/movieData';
import Movie from '../../../models/Movie';
import User from '../../../models/User';

const toSnapshot = (movie) => ({
  movieId: movie.id,
  sourceId: movie.sourceId,
  title: movie.title,
  overview: movie.overview,
  posterUrl: movie.posterUrl,
  vote_average: movie.vote_average,
  release_date: movie.release_date,
  genres: movie.genres,
});

async function updateCollectionSnapshots(movie) {
  const snapshot = toSnapshot(movie);
  await User.updateMany(
    { 'favorites.movieId': movie.id },
    {
      $set: {
        'favorites.$.title': snapshot.title,
        'favorites.$.overview': snapshot.overview,
        'favorites.$.posterUrl': snapshot.posterUrl,
        'favorites.$.vote_average': snapshot.vote_average,
        'favorites.$.release_date': snapshot.release_date,
        'favorites.$.genres': snapshot.genres,
      },
    },
  );
  await User.updateMany(
    { 'watchlist.movieId': movie.id },
    {
      $set: {
        'watchlist.$.title': snapshot.title,
        'watchlist.$.overview': snapshot.overview,
        'watchlist.$.posterUrl': snapshot.posterUrl,
        'watchlist.$.vote_average': snapshot.vote_average,
        'watchlist.$.release_date': snapshot.release_date,
        'watchlist.$.genres': snapshot.genres,
      },
    },
  );
}

export default async function handler(req, res) {
  try {
    await dbConnect();
    const { id } = req.query;
    const lookup = [{ sourceId: id }];
    if (id.match(/^[a-f\d]{24}$/i)) lookup.push({ _id: id });

    if (req.method === 'GET') {
      const dbMovie = await Movie.findOne({ $or: lookup }).lean();
      const seedMovie = findSeedMovie(id);
      if (!dbMovie && !seedMovie) return res.status(404).json({ message: 'Movie not found.' });
      const movie = dbMovie ? normalizeMovie(dbMovie) : normalizeMovie(seedMovie);
      return res.status(200).json({ movie });
    }

    if (req.method === 'PATCH') {
      const user = await getAuthUser(req);
      if (!user) return res.status(401).json({ message: 'Unauthorized.' });

      const existingSeed = findSeedMovie(id);
      let movie = await Movie.findOne({ $or: lookup });

      if (!movie) {
        movie = new Movie({ sourceId: id, createdBy: user._id, ...(existingSeed || {}) });
      }

      movie.title = req.body.title;
      movie.overview = req.body.overview;
      movie.posterUrl = req.body.posterUrl;
      movie.vote_average = req.body.vote_average;
      movie.release_date = req.body.release_date;
      movie.genres = req.body.genres || [];
      await movie.save();

      const normalized = normalizeMovie(movie);
      await updateCollectionSnapshots(normalized);
      return res.status(200).json({ movie: normalized });
    }

    res.setHeader('Allow', ['GET', 'PATCH']);
    return res.status(405).json({ message: `Method ${req.method} not allowed.` });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Server error.' });
  }
}
