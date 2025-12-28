// nodes/BaseNode.js
import { Handle, Position } from 'reactflow';

export const BaseNode = ({ title, inputs = [], outputs = [], children }) => {
  return (
    <div
      style={{
        padding: 12,
        borderRadius: 12,
        border: '1px solid #e5e7eb',
        background: '#ffffff',
        minWidth: 220,
        boxShadow: '0 10px 25px rgba(15,23,42,0.08)',
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif',
      }}
    >
      <div
        style={{
          fontWeight: 700,
          marginBottom: 8,
          fontSize: 18,
          color: '#111827',
        }}
      >
        {title}
      </div>

      <div style={{ marginBottom: 4 }}>{children}</div>

      {inputs.map((id, idx) => (
        <Handle
          key={id}
          type="target"
          id={id}
          position={Position.Left}
          style={{
            top: 40 + idx * 22,
            background: '#0f172a',
            width: 10,
            height: 10,
          }}
        />
      ))}

      {outputs.map((id, idx) => (
        <Handle
          key={id}
          type="source"
          id={id}
          position={Position.Right}
          style={{
            top: 40 + idx * 22,
            background: '#0f172a',
            width: 10,
            height: 10,
          }}
        />
      ))}
    </div>
  );
};
