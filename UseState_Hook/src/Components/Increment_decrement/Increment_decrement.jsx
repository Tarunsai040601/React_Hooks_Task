import React, { useState } from "react";

const Increment_decrement = () => {
  const [count, setCount] = useState(0);
  const handlerIncrement = () => {
    setCount((prev) => prev + 1);
  };
  const handlerReset = () => {
    setCount(0);
  };

  const handlerDecrement = () => {
    if (count > 0) {
      setCount((prev) => prev - 1);
    }
  };
  return (
    <div>
      <h1>count:{count}</h1>
      <button onClick={handlerIncrement}>Increment</button>
      <button onClick={handlerReset}>ReSet</button>
      <button onClick={handlerDecrement}>Decrement</button>
    </div>
  );
};

export default Increment_decrement;
