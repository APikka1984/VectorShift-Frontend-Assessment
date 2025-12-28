// textNode.js
import { useState, useEffect, useRef } from 'react';
import { BaseNode } from './BaseNode';

const variableRegex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState(['input']);
  const textareaRef = useRef(null);

  // auto-resize height
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = '0px';
    el.style.height = el.scrollHeight + 'px';
  }, [currText]);

  // extract variables from {{var}} and dedupe
  useEffect(() => {
    const found = new Set();
    let match;
    while ((match = variableRegex.exec(currText)) !== null) {
      found.add(match[1]);
    }
    setVariables(found.size ? Array.from(found) : []);
  }, [currText]);

  return (
    <BaseNode
      title="Text"
      inputs={variables}          // dynamic handles for variables
      outputs={['text']}
    >
      <textarea
        ref={textareaRef}
        style={{ width: '100%', minHeight: 60, padding: 4, resize: 'none' }}
        value={currText}
        onChange={(e) => setCurrText(e.target.value)}
      />
    </BaseNode>
  );
};
