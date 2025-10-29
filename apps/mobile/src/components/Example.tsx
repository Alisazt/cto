import { useState } from 'react';

import { Button, Text, View } from 'react-native';

interface ExampleProps {
  title: string;
}

export const Example = ({ title }: ExampleProps) => {
  const [count, setCount] = useState(0);

  return (
    <View>
      <Text>{title}</Text>
      <Text>Count: {count}</Text>
      <Button title="Increment" onPress={() => setCount(count + 1)} />
    </View>
  );
};
