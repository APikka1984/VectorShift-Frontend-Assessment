// toolbar.js
import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => (
  <div style={{ padding: 8 }}>
    <DraggableNode label="Input" nodeType="customInput" />
    <DraggableNode label="LLM" nodeType="llm" />
    <DraggableNode label="Output" nodeType="customOutput" />
    <DraggableNode label="Text" nodeType="text" />
    <DraggableNode label="Math" nodeType="math" />
    <DraggableNode label="Formatter" nodeType="formatter" />
  </div>
);
