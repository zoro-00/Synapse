// InputNode.js

import BaseNode from "./BaseNode";
import { useNodeField } from "../hooks/useNodeField";

export const InputNode = ({ id, data = {} }) => {
  const [currName, setCurrName] = useNodeField(
    id,
    "inputName",
    data.inputName || id.replace("customInput-", "input_"),
  );
  const [inputType, setInputType] = useNodeField(
    id,
    "inputType",
    data.inputType || "Text",
  );

  return (
    <BaseNode
      id={id}
      title="Input"
      icon="📥"
      headerColor="linear-gradient(135deg, #059669, #10b981)"
      outputs={[{ id: "value" }]}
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
          value={inputType}
          onChange={(e) => setInputType(e.target.value)}
        >
          <option value="Text">Text</option>
          <option value="File">File</option>
        </select>
      </label>
    </BaseNode>
  );
};
