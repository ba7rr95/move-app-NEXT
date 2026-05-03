import { api } from './api.js';
import { mockMovies } from '../data/mockMovies.js';

const apiKey = import.meta.env.VITE_TMDB_API_KEY;
const OVERRIDES_KEY = 'movieverseMovieOverrides';

const normalizeMovie = (movie) => ({
  ...movie,
  posterUrl: movie.posterUrl
    ? movie.posterUrl
    : movie.isLocal || movie.poster_path?.startsWith('http')
    ? movie.poster_path
    : movie.poster_path
      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
      : 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=800&q=80',
});

const getOverrides = () => {
  const saved = localStorage.getItem(OVERRIDES_KEY);
  return saved ? JSON.parse(saved) : {};
};

const saveOverrides = (overrides) => {
  localStorage.setItem(OVERRIDES_KEY, JSON.stringify(overrides));
};

const applyOverride = (movie) => {
  const overrides = getOverrides();
  return normalizeMovie({ ...movie, ...overrides[String(movie.id)] });
};

const toMoviePayload = (id, values, currentMovie = {}) => ({
  ...currentMovie,
  id,
  title: values.title,
  overview: values.description,
  poster_path: values.imageUrl,
  posterUrl: values.imageUrl,
  vote_average: Number(values.rating),
});

export const movieService = {
  async getPopularMovies({ query = '', page = 1 }) {
    if (!apiKey) {
      const filteredMovies = mockMovies.filter((movie) =>
        movie.title.toLowerCase().includes(query.trim().toLowerCase()),
      );

      return {
        results: filteredMovies.map(applyOverride),
        page: 1,
        total_pages: 1,
      };
    }

    const endpoint = query.trim() ? '/search/movie' : '/movie/popular';
    const response = await api.get(endpoint, {
      params: {
        api_key: apiKey,
        query: query.trim() || undefined,
        page,
      },
    });

    return {
      ...response.data,
      results: response.data.results.map(applyOverride),
    };
  },

  async getMovieDetails(id) {
    const savedCustomMovies = localStorage.getItem('customMovies');
    const customMovies = savedCustomMovies ? JSON.parse(savedCustomMovies) : [];
    const localMovie = [...customMovies, ...mockMovies].find((movie) => String(movie.id) === String(id));

    if (localMovie || !apiKey || String(id).startsWith('local-')) {
      if (!localMovie) {
        throw new Error('Movie not found.');
      }
      return applyOverride({
        release_date: 'Local collection',
        genres: [{ id: 'local', name: 'User Added' }],
        ...localMovie,
      });
    }

    const response = await api.get(`/movie/${id}`, {
      params: {
        api_key: apiKey,
      },
    });

    return applyOverride(response.data);
  },

  async updateMovie(id, values) {
    const savedCustomMovies = localStorage.getItem('customMovies');
    const customMovies = savedCustomMovies ? JSON.parse(savedCustomMovies) : [];
    const customIndex = customMovies.findIndex((movie) => String(movie.id) === String(id));

    if (customIndex >= 0) {
      const updatedMovie = normalizeMovie(toMoviePayload(id, values, customMovies[customIndex]));
      const nextMovies = [...customMovies];
      nextMovies[customIndex] = { ...updatedMovie, isLocal: true };
      localStorage.setItem('customMovies', JSON.stringify(nextMovies));
      return nextMovies[customIndex];
    }

    const currentMovie = await this.getMovieDetails(id);
    const updatedMovie = normalizeMovie(toMoviePayload(id, values, currentMovie));
    const overrides = getOverrides();
    overrides[String(id)] = updatedMovie;
    saveOverrides(overrides);
    return updatedMovie;
  },
};
