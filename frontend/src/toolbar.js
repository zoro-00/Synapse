// toolbar.js

import { DraggableNode } from "./draggableNode";
import { NODE_REGISTRY } from "./nodes/registry";

export const PipelineToolbar = () => {
  return (
    <div className="pipeline-toolbar">
      <div className="pipeline-toolbar-inner">
        {NODE_REGISTRY.map(({ type, label }) => (
          <DraggableNode key={type} type={type} label={label} />
        ))}
      </div>
    </div>
  );
};
