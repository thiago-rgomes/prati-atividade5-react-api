import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getMovieDetails } from '../services/api';
import MovieDetails from '../components/MovieDetails';
import Spinner from '../components/Spinner';
import { useFavorites } from '../hooks/useFavorites';

const MoviePage = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { favorites, toggleFavorite } = useFavorites();

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        const data = await getMovieDetails(id);
        setMovie(data);
      } catch (err) {
        setError('Erro ao carregar detalhes do filme.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchMovieDetails();
  }, [id]);

  if (loading) return <Spinner />;
  
  if (error) return <div className="error">{error}</div>;
  
  if (!movie) return <div>Filme não encontrado.</div>;

  return (
    <div className="movie-page">
      <MovieDetails
        movie={movie}
        isFavorite={favorites.some((fav) => fav.id === movie.id)}
        toggleFavorite={toggleFavorite}
      />
    </div>
  );
};

export default MoviePage;