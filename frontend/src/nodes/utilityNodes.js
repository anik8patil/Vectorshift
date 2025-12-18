// utilityNodes.js
// Example nodes built on top of BaseNode to demonstrate the abstraction.

import { Position } from 'reactflow';
import { BaseNode } from './baseNode';

export const ConditionNode = ({ id }) => {
  const content = (
    <div className="vs-node-form">
      <div className="vs-node-copy">
        Route flow based on a boolean condition.
      </div>
    </div>
  );

  return (
    <BaseNode
      id={id}
      title="Condition"
      subtitle="Branch logic"
      content={content}
      handles={[
        { idSuffix: 'input', type: 'target', position: Position.Left },
        { idSuffix: 'true', type: 'source', position: Position.Right, style: { top: '35%' } },
        { idSuffix: 'false', type: 'source', position: Position.Right, style: { top: '65%' } },
      ]}
    />
  );
};

export const DelayNode = ({ id }) => {
  const content = (
    <div className="vs-node-form">
      <div className="vs-node-copy">
        Pause execution for a specified amount of time.
      </div>
    </div>
  );

  return (
    <BaseNode
      id={id}
      title="Delay"
      subtitle="Wait"
      content={content}
      handles={[
        { idSuffix: 'in', type: 'target', position: Position.Left },
        { idSuffix: 'out', type: 'source', position: Position.Right },
      ]}
    />
  );
};

export const HttpNode = ({ id }) => {
  const content = (
    <div className="vs-node-form">
      <div className="vs-node-copy">
        Call an external HTTP endpoint and return the response.
      </div>
    </div>
  );

  return (
    <BaseNode
      id={id}
      title="HTTP"
      subtitle="API call"
      content={content}
      handles={[
        { idSuffix: 'request', type: 'target', position: Position.Left },
        { idSuffix: 'response', type: 'source', position: Position.Right },
      ]}
    />
  );
};

export const TransformNode = ({ id }) => {
  const content = (
    <div className="vs-node-form">
      <div className="vs-node-copy">
        Apply a simple transformation to incoming data.
      </div>
    </div>
  );

  return (
    <BaseNode
      id={id}
      title="Transform"
      subtitle="Map data"
      content={content}
      handles={[
        { idSuffix: 'input', type: 'target', position: Position.Left },
        { idSuffix: 'output', type: 'source', position: Position.Right },
      ]}
    />
  );
};

export const LogNode = ({ id }) => {
  const content = (
    <div className="vs-node-form">
      <div className="vs-node-copy">
        Log values for debugging and observability.
      </div>
    </div>
  );

  return (
    <BaseNode
      id={id}
      title="Log"
      subtitle="Debug"
      content={content}
      handles={[
        { idSuffix: 'input', type: 'target', position: Position.Left },
      ]}
    />
  );
};


