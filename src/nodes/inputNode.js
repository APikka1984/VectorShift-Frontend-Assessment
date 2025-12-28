// nodes/inputNode.js
import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.inputName || id.replace('customInput-', 'input_')
  );
  const [inputType, setInputType] = useState(data?.inputType || 'Text');

  return (
    <BaseNode title="Input" outputs={['value']}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <input
          style={{ padding: 4 }}
          value={currName}
          onChange={(e) => setCurrName(e.target.value)}
        />
        <select
          style={{ padding: 4 }}
          value={inputType}
          onChange={(e) => setInputType(e.target.value)}
        >
          <option>Text</option>
          <option>Number</option>
          <option>Boolean</option>
        </select>
      </div>
    </BaseNode>
  );
};
