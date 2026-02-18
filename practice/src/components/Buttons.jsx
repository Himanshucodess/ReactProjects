import { useState } from "react";

function Buttons() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  return (
    <div className="text-white text-center mt-10">
      <h1 className="text-3xl mb-4">Count: {count}</h1>

      <button
        onClick={increment}
        className="bg-green-500 px-4 py-2 rounded mr-3"
      >
        +
      </button>

      <button
        onClick={decrement}
        className="bg-red-500 px-4 py-2 rounded"
      >
        -
      </button>
    </div>
  );
}

export default Buttons;
