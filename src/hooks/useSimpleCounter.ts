import { useState } from "react";

export function useSimpleCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);
  function increaseCount() {
    setCount((count) => count + 1);
  }
  function decreaseCount() {
    setCount((count) => count - 1);
  }
  function resetCount(value = 0) {
    setCount(value);
  }
  return { count, increaseCount, decreaseCount, resetCount };
}
