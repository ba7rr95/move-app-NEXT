import { useCollection } from '../context/CollectionContext.jsx';

export function useWatchlist() {
  const { watchlist, isInWatchlist, toggleWatchlist, removeFromWatchlist } = useCollection();
  return { watchlist, isInWatchlist, toggleWatchlist, removeFromWatchlist };
}
