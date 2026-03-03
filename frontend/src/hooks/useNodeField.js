// useNodeField.js
// Standardizes node field state: keeps local state in sync with the Zustand store
// so that submitted pipeline data always reflects the latest user edits.

import { useState, useCallback } from "react";
import { useStore } from "../store";

export const useNodeField = (nodeId, fieldName, initialValue) => {
  const updateNodeField = useStore((s) => s.updateNodeField);
  const [value, setValue] = useState(initialValue);

  const onChange = useCallback(
    (newValue) => {
      setValue(newValue);
      updateNodeField(nodeId, fieldName, newValue);
    },
    [nodeId, fieldName, updateNodeField],
  );

  return [value, onChange];
};
