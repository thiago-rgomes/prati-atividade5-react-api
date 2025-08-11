import React from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../hooks/useFavorites';
import MovieCard from '../components/MovieCard';

const Favorites = () => {
  const { favorites, toggleFavorite } = useFavorites();

  return (
    <div className="favorites-page">
      <h1>Meus Filmes Favoritos</h1>
      
      {favorites.length === 0 ? (
        <p>
          Você ainda não tem filmes favoritos. <Link to="/">Busque filmes</Link> para adicionar.
        </p>
      ) : (
        <div className="movies-grid">
          {favorites.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              isFavorite={true}
              toggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;