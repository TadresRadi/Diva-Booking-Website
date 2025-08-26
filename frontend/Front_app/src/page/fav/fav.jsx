import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import HotelsCard from '../../components/hotel_card/hotels_card';
import { fetchFavorites } from '../../store/slice/fav';

export default function FavoritesPage() {
  const dispatch = useDispatch();
  const favoriteHotels = useSelector((state) => state.favorites.favoriteHotels);

  useEffect(() => {
    dispatch(fetchFavorites());
  }, [dispatch]);

  return (
    <div style={styles.wrapper}>
      <div style={styles.header}>
        <h1 style={styles.title}>
          Your Favorite Hotels
          {favoriteHotels.length > 0 && (
            <span style={styles.badge}>{favoriteHotels.length}</span>
          )}
        </h1>
        <p style={styles.subtitle}>
          Discover and manage the places you've saved.
        </p>
      </div>

      {favoriteHotels.length === 0 ? (
        <div style={styles.emptyContainer}>
          <img
            src="/no-favorites.svg"
            alt="No favorites"
            style={styles.emptyImage}
          />
          <p style={styles.emptyText}>
            You haven’t added any hotels yet.
            Start browsing and mark your favorite stays to see them here.
          </p>
        </div>
      ) : (
        <div style={styles.grid}>
          {favoriteHotels.map((hotel) => (
            <HotelsCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  wrapper: {
    padding: '3rem 2rem',
    backgroundColor: '#fefefe',
    minHeight: '100vh',
    fontFamily: 'Inter, sans-serif',
  },
  header: {
    textAlign: 'center',
    marginBottom: '2.5rem',
  },
  title: {
    fontSize: '2.4rem',
    fontWeight: '700',
    color: '#d7263d',
    marginBottom: '0.4rem',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.6rem',
  },
  subtitle: {
    color: '#666',
    fontSize: '1rem',
    fontWeight: '400',
  },
  badge: {
    backgroundColor: '#d7263d',
    color: 'white',
    fontSize: '0.9rem',
    padding: '0.2rem 0.7rem',
    borderRadius: '999px',
    fontWeight: '600',
    boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1)',
  },
  emptyContainer: {
    textAlign: 'center',
    paddingTop: '3rem',
    color: '#999',
  },
  emptyImage: {
    width: '220px',
    opacity: 0.85,
    marginBottom: '1.5rem',
  },
  emptyText: {
    fontSize: '1.1rem',
    lineHeight: '1.6',
    maxWidth: '500px',
    margin: '0 auto',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '1.5rem',
  },
};