// textNode.js

import { useMemo, useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './baseNode';

// Valid JS identifier inside {{var}}
const VARIABLE_REGEX = /\{\{\s*([a-zA-Z_$][0-9a-zA-Z_$]*)\s*\}\}/g;

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');

  // Extract unique variable names from the current text
  const variables = useMemo(() => {
    const found = new Set();
    let match;
    while ((match = VARIABLE_REGEX.exec(currText)) !== null) {
      found.add(match[1]);
    }
    return Array.from(found);
  }, [currText]);

  // Auto-size node based on content (approximate width/height)
  const { width, height } = useMemo(() => {
    const lines = currText.split('\n');
    const longest = lines.reduce((max, line) => Math.max(max, line.length), 0);
    const w = Math.min(420, 200 + longest * 6);
    const h = Math.min(260, 100 + lines.length * 20);
    return { width: w, height: h };
  }, [currText]);

  const content = (
    <div className="vs-node-form">
      <label className="vs-field vs-field-full">
        <span className="vs-field-label">Text</span>
        <textarea
          className="vs-textarea"
          value={currText}
          onChange={(e) => setCurrText(e.target.value)}
          rows={3}
        />
      </label>
      {variables.length > 0 && (
        <div className="vs-node-badge-row">
          {variables.map((v) => (
            <span key={v} className="vs-badge">
              {v}
            </span>
          ))}
        </div>
      )}
    </div>
  );

  // Dynamic handles for each variable on the left side
  const dynamicHandles = variables.map((v, index) => ({
    id: `${id}-var-${v}`,
    type: 'target',
    position: Position.Left,
    style: {
      top: `${30 + index * 15}%`,
    },
  }));

  return (
    <div style={{ width, height }}>
      <BaseNode
        id={id}
        title="Text"
        subtitle="Template"
        content={content}
        handles={[
          {
            idSuffix: 'output',
            type: 'source',
            position: Position.Right,
          },
        ]}
        dynamicHandles={dynamicHandles}
      />
    </div>
  );
};

