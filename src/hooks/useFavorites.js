import { useCollection } from '../context/CollectionContext.jsx';

export function useFavorites() {
  const { favorites, isFavorite, toggleFavorite, removeFavorite } = useCollection();
  return { favorites, isFavorite, toggleFavorite, removeFavorite };
}
