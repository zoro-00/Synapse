// llmNode.js

import BaseNode from "./BaseNode";

export const LLMNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      title="LLM"
      icon="🤖"
      headerColor="linear-gradient(135deg, #7c3aed, #8b5cf6)"
      inputs={[{ id: "system" }, { id: "prompt" }]}
      outputs={[{ id: "response" }]}
    >
      <span>GPT-4 / Claude / Gemini</span>
    </BaseNode>
  );
};
