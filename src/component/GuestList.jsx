import React, { useState } from 'react';

const GUEST_POOL = ["Alice", "Bob", "Charlie", "Dana", "Eve", "Frank"];

const GuestList = () => {
  const [guests, setGuests] = useState([]);

  const addRandomGuest = () => {
    const randomGuest = GUEST_POOL[Math.floor(Math.random() * GUEST_POOL.length)];
    // Add the new guest to the existing list of guests
    setGuests(prevGuests => [...prevGuests, randomGuest]);
  };

  const clearGuests = () => {
    setGuests([]);
  };

  return (
    <div className="guest-list">
      <h3>Guest List</h3>
      <button onClick={addRandomGuest}>Add Random Guest</button>
      <button onClick={clearGuests} style={{ marginLeft: '0.5rem' }}>Clear List</button>
      <ul>
        {guests.map((guest, index) => (
          <li key={index}>{guest}</li>
        ))}
      </ul>
    </div>
  );
};

export default GuestList;