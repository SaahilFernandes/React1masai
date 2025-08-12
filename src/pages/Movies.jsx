
import React from 'react';
import data from '../assets/data';
import MovieCard from '../component/MovieCard';
const Movies = () => {
  return (
    <div className="movies-container">
      {data.map((movie, index) => (
        <MovieCard
          key={index} 
          title={movie.title}
          posterUrl={movie.posterUrl}
          rating={movie.rating}
          genre={movie.genre}
        />
      ))}
    </div>
  );
};

export default Movies;