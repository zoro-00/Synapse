// textNode.js

import { useRef, useEffect, useMemo } from "react";
import BaseNode from "./BaseNode";
import { useNodeField } from "../hooks/useNodeField";

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useNodeField(
    id,
    "text",
    data?.text || "{{input}}",
  );
  const textareaRef = useRef(null);

  // Auto-resize textarea
  useEffect(() => {
    const ta = textareaRef.current;
    if (ta) {
      ta.style.height = "auto";
      ta.style.height = `${ta.scrollHeight}px`;
    }
  }, [currText]);

  // Extract unique {{ variableName }} variables
  const variables = useMemo(() => {
    const regex = /{{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*}}/g;
    const vars = new Set();
    let match;
    while ((match = regex.exec(currText)) !== null) {
      vars.add(match[1]);
    }
    return [...vars];
  }, [currText]);

  const dynamicInputs = useMemo(
    () => variables.map((v) => ({ id: v })),
    [variables],
  );

  return (
    <BaseNode
      id={id}
      title="Text"
      icon="📝"
      headerColor="linear-gradient(135deg, #0284c7, #0ea5e9)"
      inputs={dynamicInputs}
      outputs={[{ id: "output" }]}
    >
      <label>
        Text:
        <textarea
          ref={textareaRef}
          className="text-node-textarea"
          value={currText}
          onChange={(e) => setCurrText(e.target.value)}
          rows={1}
        />
      </label>
      {variables.length > 0 && (
        <div className="text-node-vars">Variables: {variables.join(", ")}</div>
      )}
    </BaseNode>
  );
};
