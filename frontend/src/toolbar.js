// toolbar.js

import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {
  return (
    <div className="vs-toolbar">
      <div className="vs-toolbar-inner">
        <span className="vs-toolbar-title">Nodes</span>
        <div className="vs-toolbar-nodes">
          <DraggableNode type="customInput" label="Input" />
          <DraggableNode type="llm" label="LLM" />
          <DraggableNode type="customOutput" label="Output" />
          <DraggableNode type="text" label="Text" />
          {/* New demo nodes using the abstraction */}
          <DraggableNode type="condition" label="Condition" />
          <DraggableNode type="delay" label="Delay" />
          <DraggableNode type="http" label="HTTP" />
          <DraggableNode type="transform" label="Transform" />
          <DraggableNode type="log" label="Log" />
        </div>
      </div>
    </div>
  );
};
