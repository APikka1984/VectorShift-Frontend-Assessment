// App.js
import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';

function App() {
  return (
    <div style={{ height: '100vh', display: 'flex', background: '#f3f4f6' }}>
      <div
        style={{
          width: 260,
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
          padding: 12,
          borderRight: '1px solid #e5e7eb',
          background: '#0f172a',
          color: '#e5e7eb',
        }}
      >
        <h1 style={{ margin: 0, fontSize: 20 }}>VectorShift Flow</h1>
        <p style={{ margin: 0, fontSize: 12, opacity: 0.7 }}>
          Drag nodes to build your pipeline.
        </p>
        <PipelineToolbar />
        <div style={{ marginTop: 'auto' }}>
          <SubmitButton />
        </div>
      </div>

      <div style={{ flex: 1, padding: 16 }}>
        <PipelineUI />
      </div>
    </div>
  );
}

export default App;
