// hooks/useCounter.ts
//
// PURPOSE: A custom hook = reusable logic that uses React state.
// Rules: the name must start with "use", and it can call other hooks (useState, etc.).
// This keeps logic out of your screens so they stay clean.
//
// Usage inside any component:
//   const { count, increment, reset } = useCounter();

import { useState } from 'react';

export function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);

  const increment = () => setCount((c) => c + 1);
  const decrement = () => setCount((c) => c - 1);
  const reset = () => setCount(initialValue);

  // Return whatever the component needs to read or call.
  return { count, increment, decrement, reset };
}
