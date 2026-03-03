// registry.js
// Single source of truth for all node types.
// Adding a new node = create the component file + add one entry here.

import { InputNode } from "./inputNode";
import { LLMNode } from "./llmNode";
import { OutputNode } from "./outputNode";
import { TextNode } from "./textNode";
import { FilterNode } from "./filterNode";
import { MergeNode } from "./mergeNode";
import { NoteNode } from "./noteNode";
import { APINode } from "./apiNode";
import { TransformNode } from "./transformNode";

export const NODE_REGISTRY = [
  { type: "customInput", label: "Input", component: InputNode },
  { type: "llm", label: "LLM", component: LLMNode },
  { type: "customOutput", label: "Output", component: OutputNode },
  { type: "text", label: "Text", component: TextNode },
  { type: "filter", label: "Filter", component: FilterNode },
  { type: "merge", label: "Merge", component: MergeNode },
  { type: "note", label: "Note", component: NoteNode },
  { type: "api", label: "API", component: APINode },
  { type: "transform", label: "Transform", component: TransformNode },
];

// Derive the nodeTypes map consumed by React Flow
export const nodeTypes = Object.fromEntries(
  NODE_REGISTRY.map(({ type, component }) => [type, component]),
);
