// submit.js

import { useCallback } from "react";
import { useStore } from "./store";

// Prefer environment variable in deployed environments; fall back to localhost for local dev
const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:8000";

export const SubmitButton = () => {
  const { nodes, edges } = useStore((state) => ({
    nodes: state.nodes,
    edges: state.edges,
  }));

  const handleSubmit = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE}/pipelines/parse`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const result = await response.json();
      const { num_nodes, num_edges, is_dag } = result;

      alert(
        [
          `Number of nodes: ${num_nodes}`,
          `Number of edges: ${num_edges}`,
          `Is DAG: ${is_dag ? "Yes ✅" : "No ❌"}`,
        ].join("\n")
      );
    } catch (err) {
      console.error(err);
      alert("Unable to submit pipeline. Please ensure the backend is running.");
    }
  }, [nodes, edges]);

  return (
    <button type="button" className="vs-button-primary" onClick={handleSubmit}>
      Submit Pipeline
    </button>
  );
};
