import React, { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);

  const increment = () => {
    if (count < 20) {
      setCount(count + 1);
    }
  };

  const decrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  // Derived state: The "Snack Overload!" message is derived from the count state
  const isOverload = count > 15;

  return (
    <div className="counter-container">
       <h3>Snacks</h3>
      <div className="counter">
        <button onClick={decrement} className="counter-btn" disabled={count === 0}>-</button>
        <span className="counter-value">{count}</span>
        <button onClick={increment} className="counter-btn" disabled={count === 20}>+</button>
      </div>
      {isOverload && <p style={{ color: 'red', fontWeight: 'bold' }}>Snack Overload!</p>}
    </div>
  );
};

export default Counter;