export const fallbackPoster =
  'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=800&q=80';

export const seedMovies = [
  {
    sourceId: 'seed-interstellar',
    title: 'Interstellar',
    overview: 'A team of explorers travels through a wormhole in space in an attempt to ensure humanity survives.',
    posterUrl: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    vote_average: 8.4,
    release_date: '2014-11-07',
    genres: ['Science Fiction', 'Drama'],
  },
  {
    sourceId: 'seed-dark-knight',
    title: 'The Dark Knight',
    overview: 'Batman faces the Joker, a criminal mastermind who plunges Gotham into chaos.',
    posterUrl: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
    vote_average: 8.5,
    release_date: '2008-07-18',
    genres: ['Action', 'Crime'],
  },
  {
    sourceId: 'seed-dune',
    title: 'Dune',
    overview: 'A gifted young man must travel to the most dangerous planet in the universe to secure his family future.',
    posterUrl: 'https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg',
    vote_average: 7.8,
    release_date: '2021-10-22',
    genres: ['Science Fiction', 'Adventure'],
  },
  {
    sourceId: 'seed-spider-verse',
    title: 'Spider-Man: Across the Spider-Verse',
    overview: 'Miles Morales catapults across the Multiverse and meets a team of Spider-People.',
    posterUrl: 'https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg',
    vote_average: 8.4,
    release_date: '2023-06-02',
    genres: ['Animation', 'Adventure'],
  },
];

export function normalizeMovie(movie) {
  const id = movie._id?.toString() || movie.sourceId || movie.id;
  return {
    id,
    sourceId: movie.sourceId || id,
    title: movie.title,
    overview: movie.overview,
    posterUrl: movie.posterUrl || fallbackPoster,
    vote_average: Number(movie.vote_average || 0),
    release_date: movie.release_date || '',
    genres: movie.genres || [],
    createdBy: movie.createdBy || null,
  };
}

export function findSeedMovie(id) {
  return seedMovies.find((movie) => movie.sourceId === id);
}
