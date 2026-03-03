// noteNode.js

import BaseNode from "./BaseNode";
import { useNodeField } from "../hooks/useNodeField";

export const NoteNode = ({ id, data }) => {
  const [note, setNote] = useNodeField(id, "note", data?.note || "");

  return (
    <BaseNode
      id={id}
      title="Note"
      icon="📌"
      headerColor="linear-gradient(135deg, #ca8a04, #eab308)"
    >
      <textarea
        className="text-node-textarea"
        placeholder="Add a note..."
        value={note}
        onChange={(e) => setNote(e.target.value)}
        rows={2}
      />
    </BaseNode>
  );
};
