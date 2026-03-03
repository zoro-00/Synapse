# Synapse

A powerful and intuitive visual pipeline builder leveraging a React Flow frontend and a FastAPI backend. Synapse enables users to construct complex Directed Acyclic Graphs (DAGs) through a seamless drag-and-drop interface, ideal for routing data, executing API calls, and integrating LLMs.

![React Flow](https://img.shields.io/badge/React-18-blue) ![FastAPI](https://img.shields.io/badge/FastAPI-Python-green) ![License](https://img.shields.io/badge/License-MIT-yellow)

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- Python 3.10+

### Frontend Setup

```bash
cd frontend
npm install
npm start
```
Runs on http://localhost:3000 (or 3001 if 3000 is busy)

### Backend Setup

```bash
cd backend
pip install fastapi uvicorn pydantic
uvicorn main:app --reload --port 8000
```
Runs on http://localhost:8000

---

## ✨ Key Features

### Abstracted & Extensible Architecture
- **BaseNode Abstraction:** A central `BaseNode` wrapper eliminates boilerplate logic, making it trivial to create and register new node types.
- **Centralized Store:** Zustand manages the reactive graph state seamlessly, with custom hooks handling node field syncs.

### Rich Node Ecosystem
Synapse comes pre-loaded with a diverse set of customizable nodes:
- **Input / Output:** Data entry and exit points.
- **LLM:** Integration nodes for language models.
- **Text:** Dynamic text nodes supporting variable parsing (`{{ variable }}`). When a variable is detected, dynamic input handles are automatically generated.
- **Filter:** Conditional routing (contains, equals, regex).
- **Merge:** Data aggregation from multiple sources.
- **API:** HTTP request node (GET/POST/PUT/DELETE).
- **Transform:** Text manipulation operations (uppercase, lowercase, trim, reverse).
- **Note:** Sticky notes for pipeline documentation.

### Dynamic Auto-Resizing & Variable Parsing
- Textarea nodes dynamically conform to their content size for an optimal editing experience.
- Typing `{{input}}` inside a text node triggers a regex parser that automatically maps and spins up dynamic input handles.

### Modern & Responsive UI/UX
- **Dark Theme:** Sleek `#1a1a2e` background with smooth hover effects and robust node animations.
- **Color-Coded Nodes:** Intuitive gradient headers based on node function.
- **Interactive Toolbar:** Draggable toolbar elements with matching node colors.
- **Alert Notifications:** Slide-in alerts for real-time pipeline status checks.

---

## 💻 Backend Pipeline Parsing

Synapse mathematically validates the constructed pipelines.
By sending a `POST /pipelines/parse` request with the graph's nodes and edges, the FastAPI server utilizes **Kahn's Algorithm** to:
1. Calculate the exact number of nodes and edges within the graph.
2. Determine if the graph constitutes a valid Directed Acyclic Graph (DAG) by detecting cyclic dependencies.

**Example Request:**
```json
{
  "nodes": [
    { "id": "node-1", "type": "text" },
    { "id": "node-2", "type": "llm" }
  ],
  "edges": [
    { "source": "node-1", "target": "node-2" }
  ]
}
```

**Example Response:**
```json
{
  "num_nodes": 2,
  "num_edges": 1,
  "is_dag": true
}
```

---

## 📁 Project Structure

```text
synapse/
├── frontend/
│   └── src/
│       ├── nodes/
│       │   ├── BaseNode.jsx      # Core abstraction component
│       │   ├── registry.js       # Node type registry
│       │   └── ...[node types]
│       ├── hooks/
│       │   └── useNodeField.js   # State sync hook
│       ├── store.js              # Zustand store
│       ├── submit.js             # API integration
│       ├── toolbar.js            # Node palette
│       ├── ui.js                 # React Flow canvas
│       └── index.css             # Global styles / CSS Variables
└── backend/
    └── main.py                   # FastAPI server logic
```

---

## � Validating the Pipeline

1. **Boot** both the frontend and backend servers.
2. **Drag & Drop** nodes from the drag-and-drop toolbar onto the canvas.
3. **Connect** the output handles of nodes to the input handles of others.
4. **Submit:** Click the submit button to execute the DAG validation algorithms and view real-time feedback via UI alerts.

---

## 🛠 Technologies Used

- **Frontend:** React 18, React Flow, Zustand
- **Backend:** Python, FastAPI, Pydantic
- **Styling:** Vanilla CSS with custom CSS variables

---

## 📄 License

MIT
