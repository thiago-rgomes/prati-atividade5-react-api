import React, { useState, useEffect } from 'react';
import { searchMovies } from '../services/api';
import SearchBar from '../components/SearchBar';
import MovieCard from '../components/MovieCard';
import Pagination from '../components/Pagination';
import Spinner from '../components/Spinner';
import { useFavorites } from '../hooks/useFavorites';

const Home = () => {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const { favorites, toggleFavorite } = useFavorites();

  const handleSearch = async (page = 1) => {
    if (!query.trim()) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const data = await searchMovies(query, page);
      setMovies(data.results);
      setCurrentPage(data.page);
      setTotalPages(data.total_pages);
    } catch (err) {
      setError('Erro ao buscar filmes. Tente novamente.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (query) {
      handleSearch();
    }
  }, []);

  return (
    <div className="home-page">
      <h1>Busque Filmes</h1>
      <SearchBar 
        query={query} 
        setQuery={setQuery} 
        handleSearch={() => handleSearch(1)} 
      />
      
      {loading && <Spinner />}
      
      {error && <div className="error">{error}</div>}
      
      {movies.length > 0 && (
        <>
          <div className="movies-grid">
            {movies.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                isFavorite={favorites.some((fav) => fav.id === movie.id)}
                toggleFavorite={toggleFavorite}
              />
            ))}
          </div>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(page) => handleSearch(page)}
          />
        </>
      )}
      
      {!loading && !error && movies.length === 0 && query && (
        <p>Nenhum filme encontrado.</p>
      )}
    </div>
  );
};

export default Home;