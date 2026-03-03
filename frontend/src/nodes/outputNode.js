// outputNode.js

import BaseNode from "./BaseNode";
import { useNodeField } from "../hooks/useNodeField";

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useNodeField(
    id,
    "outputName",
    data?.outputName || id.replace("customOutput-", "output_"),
  );
  const [outputType, setOutputType] = useNodeField(
    id,
    "outputType",
    data?.outputType || "Text",
  );

  return (
    <BaseNode
      id={id}
      title="Output"
      icon="📤"
      headerColor="linear-gradient(135deg, #dc2626, #ef4444)"
      inputs={[{ id: "value" }]}
    >
      <label>
        Name:
        <input
          type="text"
          value={currName}
          onChange={(e) => setCurrName(e.target.value)}
        />
      </label>
      <label>
        Type:
        <select
          value={outputType}
          onChange={(e) => setOutputType(e.target.value)}
        >
          <option value="Text">Text</option>
          <option value="Image">Image</option>
        </select>
      </label>
    </BaseNode>
  );
};
