// This file demonstrates import sorting
import { useEffect } from 'react';

import Link from 'next/link';

import { Example } from '@/components/Example';
import { greet } from '@/utils/helpers';

export const TestImports = () => {
  useEffect(() => {
    // Simulated effect
    console.log(greet('World'));
  }, []);

  return (
    <div>
      <Example title="Test" />
      <Link href="/">Home</Link>
    </div>
  );
};
