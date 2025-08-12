import React from 'react';

const Poster = ({ src, alt, size = "medium" }) => {
  // The className is dynamically created based on the size prop
  const posterClassName = `poster poster-${size}`;
  
  return (
    <img
      src={src}
      alt={alt}
      className={posterClassName}
    />
  );
};

export default Poster;