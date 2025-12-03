# Analysis: `function_flow` and `fastapi-flow` Integration

## Overview

The two projects, `function_flow` (frontend) and `fastapi-flow` (backend), are designed to function as a client-server application for creating and executing workflows.

-   **`function_flow`**: A React-based UI for visually constructing a workflow graph.
-   **`fastapi-flow`**: A Python-based API for receiving the graph and executing the corresponding algorithm plugins.

**Conclusion:** They can and should work together, but currently **cannot** because the integration logic is missing.

---

## Current Status

| Component         | Status                                                                                                                                                                                          |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Frontend**      | The UI allows users to drag, drop, and connect nodes to build a visual graph. It runs on `http://localhost:8899`.                                                                                |
| **Backend**       | The API is capable of receiving a graph, performing a topological sort, and executing corresponding Python functions (plugins). It runs on `http://localhost:8000`.                               |
| **Integration**   | **Missing.** The frontend does not send the graph to the backend. The backend has no way to receive work from the UI.                                                                           |

---

## Required Integration Steps

To make them work together, the following three key areas must be addressed:

### 1. Implement Frontend-to-Backend Communication

The `function_flow` application needs a way to send the graph to the `fastapi-flow` backend.

-   **Action:** Add a "Run" button to the `function_flow` UI (e.g., in the `MenuBar.js` component).
-   **Logic:** When clicked, this button should:
    1.  Read the `nodes` and `edges` from the React Flow state.
    2.  Format them into the JSON structure expected by the backend's `FlowGraph` model.
    3.  Send this JSON payload via a `POST` request to the backend endpoint: `http://localhost:8000/api/run-flow`.
    4.  Display the execution result from the backend (e.g., in the `LogPanel.js` component).
-   **Backend Change:** The FastAPI backend must be configured for **CORS** (Cross-Origin Resource Sharing) to accept requests from the frontend's origin (`http://localhost:8899`).

### 2. Synchronize Node Types

The `type` of a node in the frontend must exactly match the `NODE_NAME` of a plugin in the backend. There is currently a mismatch.

-   **Frontend (`Sidebar.js`):** Node types are `'input'`, `'default'`, `'output'`.
-   **Backend (`algorithms/`):** Plugin names are `'LoadNode'`, `'FilterNode'`.

-   **Action:** Align the node types. For example, change the `Sidebar.js` component in `function_flow` to create nodes with types `'LoadNode'` and `'FilterNode'`.

    ```javascript
    // Example for Sidebar.js
    <div className="dndnode" onDragStart={(event) => onDragStart(event, 'LoadNode')} draggable>
      Load Node
    </div>
    <div className="dndnode" onDragStart={(event) => onDragStart(event, 'FilterNode')} draggable>
      Filter Node
    </div>
    ```

### 3. Implement Node Parameterization

The backend plugins require parameters (e.g., `file` for `LoadNode`, `threshold` for `FilterNode`), but the frontend nodes currently have no UI to set these.

-   **Action:** Enhance the `function_flow` UI. When a user selects a node, a properties panel should appear (the existing `NodeInfoPanel.js` could be adapted for this).
-   **Logic:** This panel should display input fields corresponding to the parameters required by that node's algorithm. The values entered by the user should be saved into the `node.data` object. This `data` object is then sent to the backend as part of the graph.
