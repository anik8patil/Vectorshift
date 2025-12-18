// baseNode.js
// Generic, styled node component that can be configured by each concrete node.

import { Handle, Position } from 'reactflow';

/**
 * @param {Object} props
 * @param {string} props.id - React Flow node id
 * @param {Object} props.data - React Flow node data
 * @param {string} props.title - Title shown at the top of the node
 * @param {string} [props.subtitle] - Optional subtitle / description
 * @param {JSX.Element | null} [props.content] - Custom JSX content area
 * @param {Array<Object>} [props.handles] - Static handles configuration
 *   Each handle: { idSuffix, type, position, style }
 * @param {Array<Object>} [props.dynamicHandles] - Optional dynamic handles (e.g. Text variables)
 */
export const BaseNode = ({
  id,
  title,
  subtitle,
  content,
  handles = [],
  dynamicHandles = [],
}) => {
  return (
    <div
      className="vs-node"
    >
      <div className="vs-node-header">
        <span className="vs-node-title">{title}</span>
        {subtitle && <span className="vs-node-subtitle">{subtitle}</span>}
      </div>

      <div className="vs-node-body">
        {content}
      </div>

      {/* Static handles */}
      {handles.map((h) => (
        <Handle
          key={h.idSuffix}
          type={h.type}
          position={h.position}
          id={`${id}-${h.idSuffix}`}
          style={h.style}
        />
      ))}

      {/* Dynamic handles (e.g. variables for Text node) */}
      {dynamicHandles.map((h) => (
        <Handle
          key={h.id}
          type={h.type}
          position={h.position || Position.Left}
          id={h.id}
          style={h.style}
        />
      ))}
    </div>
  );
};


