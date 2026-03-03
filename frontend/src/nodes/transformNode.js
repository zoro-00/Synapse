// transformNode.js

import BaseNode from "./BaseNode";
import { useNodeField } from "../hooks/useNodeField";

export const TransformNode = ({ id, data }) => {
  const [operation, setOperation] = useNodeField(
    id,
    "operation",
    data?.operation || "uppercase",
  );

  return (
    <BaseNode
      id={id}
      title="Transform"
      icon="⚡"
      headerColor="linear-gradient(135deg, #ea580c, #f97316)"
      inputs={[{ id: "input" }]}
      outputs={[{ id: "output" }]}
    >
      <label>
        Operation:
        <select
          value={operation}
          onChange={(e) => setOperation(e.target.value)}
        >
          <option value="uppercase">Uppercase</option>
          <option value="lowercase">Lowercase</option>
          <option value="trim">Trim</option>
          <option value="reverse">Reverse</option>
          <option value="json_parse">JSON Parse</option>
        </select>
      </label>
    </BaseNode>
  );
};
