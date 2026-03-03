// mergeNode.js

import BaseNode from "./BaseNode";

export const MergeNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      title="Merge"
      icon="🔗"
      headerColor="linear-gradient(135deg, #0d9488, #14b8a6)"
      inputs={[{ id: "input_a" }, { id: "input_b" }]}
      outputs={[{ id: "merged" }]}
    >
      <span>Combines two inputs into one.</span>
    </BaseNode>
  );
};
