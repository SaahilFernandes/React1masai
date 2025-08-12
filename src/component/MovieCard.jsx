import React from 'react';
import Poster from './Poster';
import Tag from './Tag';

const MovieCard = ({ title, genre, posterUrl, rating }) => {
  return (
    <div className="movie-card">
      <Poster src={posterUrl} alt={`${title} Poster`} size="large" />
      <h3>{title}</h3>
      <p>Rating: {rating} / 10</p>
      <div>
        <Tag label={genre} color="#007bff" />
        {/* Conditional rendering: Show "Recommended" tag if rating is 8 or higher */}
        {rating >= 8 && <Tag label="Recommended" color="#28a745" />}
      </div>
    </div>
  );
};

export default MovieCard;