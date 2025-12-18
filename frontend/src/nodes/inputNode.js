// inputNode.js

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './baseNode';

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.inputName || id.replace('customInput-', 'input_')
  );
  const [inputType, setInputType] = useState(data?.inputType || 'Text');

  const content = (
    <div className="vs-node-form">
      <label className="vs-field">
        <span className="vs-field-label">Name</span>
        <input
          className="vs-input"
          type="text"
          value={currName}
          onChange={(e) => setCurrName(e.target.value)}
        />
      </label>
      <label className="vs-field">
        <span className="vs-field-label">Type</span>
        <select
          className="vs-select"
          value={inputType}
          onChange={(e) => setInputType(e.target.value)}
        >
          <option value="Text">Text</option>
          <option value="File">File</option>
        </select>
      </label>
    </div>
  );

  return (
    <BaseNode
      id={id}
      title="Input"
      subtitle="Pipeline entry"
      content={content}
      handles={[
        {
          idSuffix: 'value',
          type: 'source',
          position: Position.Right,
        },
      ]}
    />
  );
};

