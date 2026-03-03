// filterNode.js

import BaseNode from "./BaseNode";
import { useNodeField } from "../hooks/useNodeField";

export const FilterNode = ({ id, data }) => {
  const [condition, setCondition] = useNodeField(
    id,
    "condition",
    data?.condition || "contains",
  );
  const [value, setValue] = useNodeField(id, "value", data?.value || "");

  return (
    <BaseNode
      id={id}
      title="Filter"
      icon="🔍"
      headerColor="linear-gradient(135deg, #db2777, #ec4899)"
      inputs={[{ id: "input" }]}
      outputs={[{ id: "passed" }, { id: "rejected" }]}
    >
      <label>
        Condition:
        <select
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
        >
          <option value="contains">Contains</option>
          <option value="equals">Equals</option>
          <option value="startsWith">Starts with</option>
          <option value="regex">Regex</option>
        </select>
      </label>
      <label>
        Value:
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      </label>
    </BaseNode>
  );
};
