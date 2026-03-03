// BaseNode.jsx
// Shared abstraction for all pipeline nodes.

import { Handle, Position } from "reactflow";

const BaseNode = ({
  id,
  title,
  icon,
  inputs = [],
  outputs = [],
  children,
  style = {},
  headerColor,
}) => {
  const inputCount = inputs.length;
  const outputCount = outputs.length;

  const headerStyle = headerColor ? { background: headerColor } : {};

  return (
    <div className="base-node" style={style}>
      {/* Left-side (target) handles */}
      {inputs.map((input, idx) => (
        <Handle
          key={`${id}-${input.id}`}
          type="target"
          position={Position.Left}
          id={`${id}-${input.id}`}
          className="base-node-handle"
          style={{ top: `${((idx + 1) / (inputCount + 1)) * 100}%` }}
        />
      ))}

      {/* Header */}
      <div className="base-node-header" style={headerStyle}>
        {icon && <span className="base-node-icon">{icon}</span>}
        <span className="base-node-title">{title}</span>
      </div>

      {/* Body */}
      {children && <div className="base-node-body">{children}</div>}

      {/* Right-side (source) handles */}
      {outputs.map((output, idx) => (
        <Handle
          key={`${id}-${output.id}`}
          type="source"
          position={Position.Right}
          id={`${id}-${output.id}`}
          className="base-node-handle"
          style={{ top: `${((idx + 1) / (outputCount + 1)) * 100}%` }}
        />
      ))}
    </div>
  );
};

export default BaseNode;
