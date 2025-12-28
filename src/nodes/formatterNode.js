import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const FormatterNode = ({ id, data }) => {
  const [pattern, setPattern] = useState(data?.pattern || 'Hello, {{name}}');

  return (
    <BaseNode title="Formatter" inputs={['name']} outputs={['text']}>
      <input
        style={{ width: '100%', padding: 4 }}
        value={pattern}
        onChange={(e) => setPattern(e.target.value)}
      />
    </BaseNode>
  );
};
