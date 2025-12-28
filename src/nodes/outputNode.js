// outputNode.js
import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.outputName || id.replace('customOutput-', 'output_')
  );
  const [outputType, setOutputType] = useState(data?.outputType || 'Text');

  return (
    <BaseNode title="Output" inputs={['value']}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <input
          style={{ padding: 4 }}
          value={currName}
          onChange={(e) => setCurrName(e.target.value)}
        />
        <select
          style={{ padding: 4 }}
          value={outputType}
          onChange={(e) => setOutputType(e.target.value)}
        >
          <option>Text</option>
          <option>JSON</option>
        </select>
      </div>
    </BaseNode>
  );
};
