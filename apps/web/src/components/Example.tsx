import { useState } from 'react';

interface ExampleProps {
  title: string;
}

export const Example = ({ title }: ExampleProps) => {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>{title}</h1>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
};
