import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { useLanguage } from './LanguageContext.jsx';
import { useToast } from './ToastContext.jsx';

const CollectionContext = createContext(null);
const FAVORITES_KEY = 'movieverseFavorites';
const WATCHLIST_KEY = 'movieverseWatchlist';

const loadCollection = (key) => {
  const saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) : [];
};

const saveCollection = (key, items) => {
  localStorage.setItem(key, JSON.stringify(items));
};

const movieKey = (movieOrId) => String(typeof movieOrId === 'object' ? movieOrId.id : movieOrId);

export function CollectionProvider({ children }) {
  const [favorites, setFavorites] = useState(() => loadCollection(FAVORITES_KEY));
  const [watchlist, setWatchlist] = useState(() => loadCollection(WATCHLIST_KEY));
  const { showToast } = useToast();
  const { t } = useLanguage();

  const isFavorite = useCallback(
    (movieOrId) => favorites.some((movie) => movieKey(movie) === movieKey(movieOrId)),
    [favorites],
  );

  const isInWatchlist = useCallback(
    (movieOrId) => watchlist.some((movie) => movieKey(movie) === movieKey(movieOrId)),
    [watchlist],
  );

  const toggleFavorite = useCallback(
    (movie) => {
      setFavorites((current) => {
        const exists = current.some((item) => movieKey(item) === movieKey(movie));
        const next = exists ? current.filter((item) => movieKey(item) !== movieKey(movie)) : [movie, ...current];
        saveCollection(FAVORITES_KEY, next);
        showToast(exists ? t('removedFavorites') : t('addedFavorites'), exists ? 'info' : 'success');
        return next;
      });
    },
    [showToast],
  );

  const toggleWatchlist = useCallback(
    (movie) => {
      setWatchlist((current) => {
        const exists = current.some((item) => movieKey(item) === movieKey(movie));
        const next = exists ? current.filter((item) => movieKey(item) !== movieKey(movie)) : [movie, ...current];
        saveCollection(WATCHLIST_KEY, next);
        showToast(exists ? t('removedWatchlist') : t('addedWatchlist'), exists ? 'info' : 'success');
        return next;
      });
    },
    [showToast],
  );

  const removeFavorite = useCallback(
    (movieOrId) => {
      setFavorites((current) => {
        const next = current.filter((movie) => movieKey(movie) !== movieKey(movieOrId));
        saveCollection(FAVORITES_KEY, next);
        showToast(t('removedFavorites'), 'info');
        return next;
      });
    },
    [showToast],
  );

  const removeFromWatchlist = useCallback(
    (movieOrId) => {
      setWatchlist((current) => {
        const next = current.filter((movie) => movieKey(movie) !== movieKey(movieOrId));
        saveCollection(WATCHLIST_KEY, next);
        showToast(t('removedWatchlist'), 'info');
        return next;
      });
    },
    [showToast],
  );

  const updateMovieInCollections = useCallback((updatedMovie) => {
    const updateCollection = (items) =>
      items.map((movie) => (movieKey(movie) === movieKey(updatedMovie) ? { ...movie, ...updatedMovie } : movie));

    setFavorites((current) => {
      const next = updateCollection(current);
      saveCollection(FAVORITES_KEY, next);
      return next;
    });

    setWatchlist((current) => {
      const next = updateCollection(current);
      saveCollection(WATCHLIST_KEY, next);
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({
      favorites,
      watchlist,
      isFavorite,
      isInWatchlist,
      toggleFavorite,
      toggleWatchlist,
      removeFavorite,
      removeFromWatchlist,
      updateMovieInCollections,
    }),
    [
      favorites,
      isFavorite,
      isInWatchlist,
      removeFavorite,
      removeFromWatchlist,
      toggleFavorite,
      toggleWatchlist,
      updateMovieInCollections,
      watchlist,
    ],
  );

  return <CollectionContext.Provider value={value}>{children}</CollectionContext.Provider>;
}

export function useCollection() {
  const context = useContext(CollectionContext);
  if (!context) {
    throw new Error('useCollection must be used inside CollectionProvider');
  }
  return context;
}
