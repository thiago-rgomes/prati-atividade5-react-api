import { Link } from 'react-router-dom';

const MovieCard = ({ movie, isFavorite, toggleFavorite }) => {
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w200${movie.poster_path}`
    : 'https://via.placeholder.com/200x300?text=No+Poster';

  return (
    <div className="movie-card">
      <Link to={`/movie/${movie.id}`}>
        <img src={posterUrl} alt={movie.title} />
        <h3>{movie.title}</h3>
        <p>{movie.release_date && movie.release_date.substring(0, 4)}</p>
      </Link>
      <button onClick={() => toggleFavorite(movie)}>
        {isFavorite ? 'Remover dos Favoritos' : 'Adicionar aos Favoritos'}
      </button>
    </div>
  );
};

export default MovieCard;