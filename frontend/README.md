# VectorShift Pipeline Builder – Frontend

This frontend is part of the VectorShift technical assessment. It implements a visual pipeline builder using React and React Flow, plus a small FastAPI backend (in the `backend` folder) to validate the resulting graph.

The UI lets you drag different node types onto a canvas, connect them with edges, and submit the pipeline to the backend, which returns the number of nodes/edges and whether the graph is a DAG.

---

## Features

- **Node abstraction**

  - All nodes share a reusable `BaseNode` component that handles layout, title/subtitle, styling, and static/dynamic React Flow handles.
  - Core nodes implemented on top of this abstraction:
    - Input, Output, LLM, Text
    - Additional demo nodes: Condition, Delay, HTTP, Transform, Log

- **Modern UI and subtle animations**

  - Dark, glassy layout with a left-hand node toolbar and a framed React Flow canvas.
  - Nodes and toolbar tiles have hover/press animations (lift, glow, and slight scaling).
  - Connection handles are styled as glowing dots with micro-animations on hover.

- **Text node logic**

  - Text node auto-resizes its width/height approximately based on content length and line count.
  - Detects variables written as `{{variableName}}` (valid JS identifiers) inside the text:
    - Displays each variable as a badge.
    - Creates a corresponding dynamic input handle on the left side of the Text node for each unique variable.

- **Backend integration**
  - The Submit button collects the current `nodes` and `edges` from the React Flow state and sends them to `POST /pipelines/parse` on the FastAPI backend.
  - The backend returns `{ num_nodes, num_edges, is_dag }`, and the frontend shows these values in an alert.

---

## Tech Stack

- **Frontend:** React 18, React Flow, Zustand (for node/edge store), plain CSS (no extra UI framework).
- **Backend:** FastAPI + Uvicorn (in the sibling `backend` directory).

---

## Running the Project

### 1. Backend (FastAPI)

From the project root:

```bash
cd backend
python -m pip install fastapi uvicorn "uvicorn[standard]" pydantic
python -m uvicorn main:app --reload
```

The backend will be available at `http://localhost:8000`.

### 2. Frontend (React)

In a second terminal, from the project root:

```bash
cd frontend
npm install
npm start
```

The app will open at `http://localhost:3000`.

---

## Using the App

1. Drag nodes (Input, LLM, Output, Text, Condition, Delay, HTTP, Transform, Log) from the left toolbar onto the canvas.
2. Connect nodes by dragging from a handle on one node to a compatible handle on another.
3. For the Text node, type text with variables such as `Hello {{name}}` and observe:
   - The node grows with your text.
   - New input handles appear for each distinct variable, and variable badges show inside the node.
4. Click **Submit Pipeline** to send the current graph to the backend.
5. An alert will display:
   - The number of nodes
   - The number of edges
   - Whether the pipeline is a directed acyclic graph (`is_dag`).

This README focuses on the assessment-specific implementation. For generic CRA information, see the official Create React App docs.
