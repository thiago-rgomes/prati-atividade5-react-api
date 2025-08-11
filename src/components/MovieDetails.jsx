import React from 'react';

const MovieDetails = ({ movie, isFavorite, toggleFavorite }) => {
  const director = movie.credits?.crew.find(
    (person) => person.job === 'Director'
  );
  const cast = movie.credits?.cast.slice(0, 5);

  return (
    <div className="movie-details">
      <div className="movie-header">
        <img
          src={
            movie.poster_path
              ? `https://image.tmdb.org/t/p/w300${movie.poster_path}`
              : 'https://via.placeholder.com/300x450?text=No+Poster'
          }
          alt={movie.title}
        />
        <div className="movie-info">
          <h1>{movie.title}</h1>
          <p>{movie.release_date && movie.release_date.substring(0, 4)}</p>
          <p>Duração: {movie.runtime} minutos</p>
          <p>Avaliação: {movie.vote_average}/10</p>
          <button onClick={() => toggleFavorite(movie)}>
            {isFavorite ? 'Remover dos Favoritos' : 'Adicionar aos Favoritos'}
          </button>
        </div>
      </div>
      <div className="movie-content">
        <h2>Sinopse</h2>
        <p>{movie.overview || 'Sinopse não disponível.'}</p>
        
        {director && (
          <>
            <h2>Diretor</h2>
            <p>{director.name}</p>
          </>
        )}
        
        {cast && cast.length > 0 && (
          <>
            <h2>Elenco Principal</h2>
            <div className="cast-list">
              {cast.map((person) => (
                <div key={person.id} className="cast-member">
                  <img
                    src={
                      person.profile_path
                        ? `https://image.tmdb.org/t/p/w200${person.profile_path}`
                        : 'https://via.placeholder.com/200x300?text=No+Photo'
                    }
                    alt={person.name}
                  />
                  <p>{person.name}</p>
                  <p>como {person.character}</p>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default MovieDetails;