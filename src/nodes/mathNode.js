import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const MathNode = ({ id, data }) => {
  const [expr, setExpr] = useState(data?.expr || 'a + b');

  return (
    <BaseNode title="Math" inputs={['a', 'b']} outputs={['result']}>
      <input
        style={{ width: '100%', padding: 4 }}
        value={expr}
        onChange={(e) => setExpr(e.target.value)}
      />
    </BaseNode>
  );
};
