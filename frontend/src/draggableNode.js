// draggableNode.js

const nodeColors = {
  customInput: {
    bg: "#059669",
    border: "#10b981",
    shadow: "rgba(5, 150, 105, 0.4)",
  },
  customOutput: {
    bg: "#dc2626",
    border: "#ef4444",
    shadow: "rgba(220, 38, 38, 0.4)",
  },
  llm: { bg: "#7c3aed", border: "#8b5cf6", shadow: "rgba(124, 58, 237, 0.4)" },
  text: { bg: "#0284c7", border: "#0ea5e9", shadow: "rgba(2, 132, 199, 0.4)" },
  filter: {
    bg: "#db2777",
    border: "#ec4899",
    shadow: "rgba(219, 39, 119, 0.4)",
  },
  merge: {
    bg: "#0d9488",
    border: "#14b8a6",
    shadow: "rgba(13, 148, 136, 0.4)",
  },
  note: { bg: "#ca8a04", border: "#eab308", shadow: "rgba(202, 138, 4, 0.4)" },
  api: { bg: "#c026d3", border: "#d946ef", shadow: "rgba(192, 38, 211, 0.4)" },
  transform: {
    bg: "#ea580c",
    border: "#f97316",
    shadow: "rgba(234, 88, 12, 0.4)",
  },
};

export const DraggableNode = ({ type, label }) => {
  const colors = nodeColors[type] || {
    bg: "#6366f1",
    border: "#818cf8",
    shadow: "rgba(99, 102, 241, 0.4)",
  };

  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.target.style.cursor = "grabbing";
    event.dataTransfer.setData(
      "application/reactflow",
      JSON.stringify(appData),
    );
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div
      className={type}
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = "grab")}
      style={{
        cursor: "grab",
        minWidth: "80px",
        height: "50px",
        display: "flex",
        alignItems: "center",
        borderRadius: "8px",
        background: `linear-gradient(135deg, ${colors.bg}, ${colors.border})`,
        border: `1px solid ${colors.border}`,
        justifyContent: "center",
        flexDirection: "column",
        boxShadow: `0 3px 10px ${colors.shadow}`,
        transition: "transform 0.15s, box-shadow 0.15s",
      }}
      draggable
    >
      <span
        style={{
          color: "#fff",
          fontWeight: 600,
          fontSize: "12px",
          textTransform: "uppercase",
          letterSpacing: "0.5px",
        }}
      >
        {label}
      </span>
    </div>
  );
};
