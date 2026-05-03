import { createContext, useContext, useMemo, useState } from 'react';
import { movieService } from '../services/movieService.js';
import { useLanguage } from './LanguageContext.jsx';
import { useToast } from './ToastContext.jsx';

const MovieContext = createContext(null);

export function MovieProvider({ children }) {
  const [customMovies, setCustomMovies] = useState(() => {
    const saved = localStorage.getItem('customMovies');
    return saved ? JSON.parse(saved) : [];
  });
  const { showToast } = useToast();
  const { t } = useLanguage();

  const addMovie = (movie) => {
    const newMovie = {
      id: `local-${Date.now()}`,
      title: movie.title,
      overview: movie.description,
      poster_path: movie.imageUrl,
      vote_average: Number(movie.rating),
      isLocal: true,
    };

    setCustomMovies((current) => {
      const next = [newMovie, ...current];
      localStorage.setItem('customMovies', JSON.stringify(next));
      return next;
    });
    showToast(t('movieAdded'), 'success');
  };

  const updateMovie = async (id, values) => {
    const updatedMovie = await movieService.updateMovie(id, values);

    setCustomMovies((current) => {
      const next = current.map((movie) => (String(movie.id) === String(id) ? { ...movie, ...updatedMovie } : movie));
      localStorage.setItem('customMovies', JSON.stringify(next));
      return next;
    });

    showToast(t('movieUpdated'), 'success');
    return updatedMovie;
  };

  const value = useMemo(() => ({ customMovies, addMovie, updateMovie }), [customMovies]);

  return <MovieContext.Provider value={value}>{children}</MovieContext.Provider>;
}

export function useMovies() {
  const context = useContext(MovieContext);
  if (!context) {
    throw new Error('useMovies must be used inside MovieProvider');
  }
  return context;
}
