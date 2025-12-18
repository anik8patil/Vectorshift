// llmNode.js

import { Position } from 'reactflow';
import { BaseNode } from './baseNode';

export const LLMNode = ({ id }) => {
  const content = (
    <div className="vs-node-copy">
      <span>Large Language Model node used to generate responses.</span>
    </div>
  );

  return (
    <BaseNode
      id={id}
      title="LLM"
      subtitle="Generate text"
      content={content}
      handles={[
        {
          idSuffix: 'system',
          type: 'target',
          position: Position.Left,
          style: { top: '35%' },
        },
        {
          idSuffix: 'prompt',
          type: 'target',
          position: Position.Left,
          style: { top: '65%' },
        },
        {
          idSuffix: 'response',
          type: 'source',
          position: Position.Right,
        },
      ]}
    />
  );
};

