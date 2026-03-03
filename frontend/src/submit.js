// submit.js

import { useState, useEffect } from "react";
import { useStore } from "./store";
import { shallow } from "zustand/shallow";

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
});

export const SubmitButton = () => {
  const { nodes, edges } = useStore(selector, shallow);
  const [alert, setAlert] = useState(null);

  // Auto-dismiss alert after 5 seconds
  useEffect(() => {
    if (alert) {
      const timer = setTimeout(() => setAlert(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [alert]);

  const handleSubmit = async () => {
    console.log("Submitting...");
    try {
      const response = await fetch("http://localhost:8000/pipelines/parse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nodes, edges }),
      });

      const data = await response.json();
      console.log("Received:", data);

      setAlert(data);
    } catch (err) {
      console.error("Submit failed:", err);
    }
  };

  return (
    <>
      {alert && (
        <div
          className={`pipeline-alert ${
            alert.error ? "not-dag" : alert.is_dag ? "dag" : "not-dag"
          }`}
        >
          <span>
            {alert.error
              ? alert.message
              : `Nodes: ${alert.num_nodes} \u00A0|\u00A0 Edges: ${alert.num_edges} \u00A0|\u00A0 DAG: ${alert.is_dag ? "Yes" : "No"}`}
          </span>
          <button className="alert-close" onClick={() => setAlert(null)}>
            &times;
          </button>
        </div>
      )}
      <div className="submit-bar">
        <button className="submit-btn" type="button" onClick={handleSubmit}>
          Submit
        </button>
      </div>
    </>
  );
};
