import dbConnect from '../../../lib/dbConnect';
import { getAuthUser } from '../../../lib/auth';
import { normalizeMovie, seedMovies } from '../../../lib/movieData';
import Movie from '../../../models/Movie';

export default async function handler(req, res) {
  try {
    await dbConnect();

    if (req.method === 'GET') {
      const query = String(req.query.query || '').trim().toLowerCase();
      const dbMovies = await Movie.find({}).sort({ createdAt: -1 }).lean();
      const movies = [...dbMovies.map(normalizeMovie), ...seedMovies.map(normalizeMovie)];
      const filtered = query ? movies.filter((movie) => movie.title.toLowerCase().includes(query)) : movies;
      return res.status(200).json({ movies: filtered });
    }

    if (req.method === 'POST') {
      const user = await getAuthUser(req);
      if (!user) return res.status(401).json({ message: 'Unauthorized.' });

      const movie = await Movie.create({
        title: req.body.title,
        overview: req.body.overview,
        posterUrl: req.body.posterUrl,
        vote_average: req.body.vote_average,
        release_date: req.body.release_date,
        genres: req.body.genres || [],
        createdBy: user._id,
      });

      return res.status(201).json({ movie: normalizeMovie(movie) });
    }

    res.setHeader('Allow', ['GET', 'POST']);
    return res.status(405).json({ message: `Method ${req.method} not allowed.` });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Server error.' });
  }
}
