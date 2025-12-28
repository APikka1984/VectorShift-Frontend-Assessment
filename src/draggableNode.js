// draggableNode.js
export const DraggableNode = ({ label, nodeType }) => {
  const onDragStart = (event) => {
    event.dataTransfer.setData(
      'application/reactflow',
      JSON.stringify({ nodeType })
    );
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      onDragStart={onDragStart}
      draggable
      style={{
        marginTop: 8,
        padding: '10px 12px',
        borderRadius: 8,
        background: '#111827',
        color: '#f9fafb',
        cursor: 'grab',
        fontSize: 14,
        border: '1px solid #1f2937',
        textAlign: 'left',
      }}
    >
      {label}
    </div>
  );
};
