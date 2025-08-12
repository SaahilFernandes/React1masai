import React from 'react';

const Section = ({ title, children }) => {
  return (
    <div className="section">
      <h3>{title}</h3>
      {children}
    </div>
  );
};

// --- THIS IS THE FIX ---
// Add this line to make the component available for import
export default Section; 