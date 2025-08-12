import React from 'react';

const Tag = ({ label, color = "#6c757d" }) => {
  // Inline styles are used to set the background color dynamically
  const style = {
    backgroundColor: color,
  };

  return (
    <span className="tag" style={style}>
      {label}
    </span>
  );
};

export default Tag;