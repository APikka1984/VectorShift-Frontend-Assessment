// submit.js
import { useStore } from './store';

const API_BASE = 'http://127.0.0.1:8000';

export const SubmitButton = () => {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);

  const handleClick = async () => {
    try {
      const res = await fetch(`${API_BASE}/pipelines/parse`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!res.ok) {
        throw new Error(`Server error: ${res.status}`);
      }

      const data = await res.json();

      alert(
        `Pipeline result:\n` +
          `num_nodes: ${data.num_nodes}\n` +
          `num_edges: ${data.num_edges}\n` +
          `is_dag: ${data.is_dag}`
      );
    } catch (err) {
      console.error('Submit error', err);
      alert('Failed to submit pipeline. Check console for details.');
    }
  };

  return (
    <div style={{ padding: '8px' }}>
      <button onClick={handleClick}>Submit Pipeline</button>
    </div>
  );
};
