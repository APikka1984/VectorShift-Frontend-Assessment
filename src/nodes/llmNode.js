// llmNode.js
import { BaseNode } from './BaseNode';

export const LLMNode = ({ id, data }) => {
  const model = data?.model || 'gpt-4';
  const temperature = data?.temperature ?? 0.7;

  return (
    <BaseNode title="LLM" inputs={['prompt']} outputs={['response']}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <div>Model: {model}</div>
        <div>Temperature: {temperature}</div>
      </div>
    </BaseNode>
  );
};
