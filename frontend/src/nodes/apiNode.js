// apiNode.js

import BaseNode from "./BaseNode";
import { useNodeField } from "../hooks/useNodeField";

export const APINode = ({ id, data }) => {
  const [url, setUrl] = useNodeField(id, "url", data?.url || "");
  const [method, setMethod] = useNodeField(id, "method", data?.method || "GET");

  return (
    <BaseNode
      id={id}
      title="API"
      icon="🌐"
      headerColor="linear-gradient(135deg, #c026d3, #d946ef)"
      inputs={[{ id: "body" }]}
      outputs={[{ id: "response" }]}
    >
      <label>
        Method:
        <select value={method} onChange={(e) => setMethod(e.target.value)}>
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="DELETE">DELETE</option>
        </select>
      </label>
      <label>
        URL:
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://..."
        />
      </label>
    </BaseNode>
  );
};
