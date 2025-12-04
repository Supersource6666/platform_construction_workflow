import G6 from '@antv/g6';

let graph;

// Register custom node types
G6.registerNode('circle', {
  draw(cfg, group) {
    const keyShape = group.addShape('circle', {
      attrs: {
        x: 0,
        y: 0,
        r: 25,
        fill: '#C6E5FF',
        stroke: '#5B8FF9',
      },
      name: 'circle-shape',
    });

    // Add label
    if (cfg.label) {
      group.addShape('text', {
        attrs: {
          x: 0,
          y: 0,
          text: cfg.label,
          fill: '#000',
          fontSize: 12,
          textAlign: 'center',
          textBaseline: 'middle',
        },
        name: 'circle-label',
      });
    }

    // Add "+" symbol for edge creation
    group.addShape('text', {
      attrs: {
        x: 0,
        y: 30, // Position below the node
        text: '+',
        fill: '#5B8FF9',
        fontSize: 16,
        fontWeight: 'bold',
        cursor: 'pointer',
      },
      name: 'add-edge-symbol',
      draggable: true, // Make the "+" symbol draggable
    });

    return keyShape;
  },
});

G6.registerNode('square', {
  draw(cfg, group) {
    const keyShape = group.addShape('rect', {
      attrs: {
        x: -25,
        y: -25,
        width: 50,
        height: 50,
        fill: '#FFD591',
        stroke: '#FA8C16',
      },
      name: 'square-shape',
    });

    // Add label
    if (cfg.label) {
      group.addShape('text', {
        attrs: {
          x: 0,
          y: 0,
          text: cfg.label,
          fill: '#000',
          fontSize: 12,
          textAlign: 'center',
          textBaseline: 'middle',
        },
        name: 'square-label',
      });
    }

    // Add "+" symbol for edge creation
    group.addShape('text', {
      attrs: {
        x: 0,
        y: 30, // Position below the node
        text: '+',
        fill: '#FA8C16',
        fontSize: 16,
        fontWeight: 'bold',
        cursor: 'pointer',
      },
      name: 'add-edge-symbol',
      draggable: true, // Make the "+" symbol draggable
    });

    return keyShape;
  },
});

G6.registerNode('triangle', {
  draw(cfg, group) {
    const keyShape = group.addShape('polygon', {
      attrs: {
        points: [
          [0, -30],
          [30, 30],
          [-30, 30],
        ],
        fill: '#A7E8B4',
        stroke: '#52C41A',
      },
      name: 'triangle-shape',
    });

    // Add label
    if (cfg.label) {
      group.addShape('text', {
        attrs: {
          x: 0,
          y: 10,
          text: cfg.label,
          fill: '#000',
          fontSize: 12,
          textAlign: 'center',
          textBaseline: 'middle',
        },
        name: 'triangle-label',
      });
    }

    // Add "+" symbol for edge creation
    group.addShape('text', {
      attrs: {
        x: 0,
        y: 40, // Position below the node
        text: '+',
        fill: '#52C41A',
        fontSize: 16,
        fontWeight: 'bold',
        cursor: 'pointer',
      },
      name: 'add-edge-symbol',
      draggable: true, // Make the "+" symbol draggable
    });

    return keyShape;
  },
});

G6.registerNode('trapezoid', {
  draw(cfg, group) {
    const keyShape = group.addShape('polygon', {
      attrs: {
        points: [
          [-30, -20],
          [30, -20],
          [20, 20],
          [-20, 20],
        ],
        fill: '#FFCCC7',
        stroke: '#F5222D',
      },
      name: 'trapezoid-shape',
    });

    // Add label
    if (cfg.label) {
      group.addShape('text', {
        attrs: {
          x: 0,
          y: 0,
          text: cfg.label,
          fill: '#000',
          fontSize: 12,
          textAlign: 'center',
          textBaseline: 'middle',
        },
        name: 'trapezoid-label',
      });
    }

    // Add "+" symbol for edge creation
    group.addShape('text', {
      attrs: {
        x: 0,
        y: 30, // Position below the node
        text: '+',
        fill: '#F5222D',
        fontSize: 16,
        fontWeight: 'bold',
        cursor: 'pointer',
      },
      name: 'add-edge-symbol',
      draggable: true, // Make the "+" symbol draggable
    });

    return keyShape;
  },
});

// Function to initialize the graph
function initializeGraph(data) {
  console.log('Initializing graph with data:', data); // Debugging log

  if (!graph) {
    // Create the graph instance if it doesn't exist
    graph = new G6.Graph({
      container: 'container',
      width: window.innerWidth,
      height: window.innerHeight - 50, // Adjust height to account for the menu bar
      defaultNode: {
        size: 50,
        anchorPoints: [
          [0.5, 1], // Add anchor point at the bottom center
        ],
      },
      defaultEdge: {
        style: {
          stroke: '#F6BD16',
          lineWidth: 2,
          endArrow: true, // Add an arrow at the end of the edge
        },
      },
      modes: {
        default: ['drag-node', 'click-select', 'create-edge'], // Enable edge creation
      },
    });

    // Add event listeners after graph initialization
    addGraphEventListeners();
  }

  console.log('Calling graph.changeData with:', data); // Debugging log
  try {
    graph.changeData(data);
    console.log('Graph rendered successfully'); // Debugging log
  } catch (error) {
    console.error('Error rendering graph:', error);
  }
}

// Function to add event listeners to the graph
function addGraphEventListeners() {
  if (!graph) {
    console.error('Graph is not initialized. Cannot add event listeners.');
    return;
  }

  graph.on('node:dragstart', (event) => {
    if (event.target && event.target.get('name') === 'add-edge-symbol') {
      graph.setMode('addEdge'); // Switch to edge creation mode
      const node = event.item;
      const point = node.getAnchorPoints()[0]; // Use the anchor point at the bottom center
      graph.addItem('edge', {
        source: node.getID(),
        sourceAnchor: 0,
        target: point,
      });
    } else {
      graph.setItemState(event.item, 'dragging', true);
    }
  });

  graph.on('node:dragend', (event) => {
    if (graph.getCurrentMode() === 'addEdge') {
      graph.setMode('default'); // Switch back to default mode
    } else {
      graph.setItemState(event.item, 'dragging', false);
    }
  });

  graph.on('node:drag', (event) => {
    const model = event.item.getModel();
    model.x = event.x;
    model.y = event.y;
    graph.updateItem(event.item, model);
  });

  graph.on('node:contextmenu', (event) => {
    event.preventDefault();
    const { clientX, clientY } = event.originalEvent;
    const node = event.item;

    if (!node) {
      console.warn('Right-clicked on a null node. Ignoring.');
      return; // Exit if the node is null
    }

    // Position the context menu
    contextMenu.style.left = `${clientX}px`;
    contextMenu.style.top = `${clientY}px`;
    contextMenu.style.display = 'block';

    // Add delete functionality to the "删除" button
    deleteButton.onclick = () => {
      const nodeId = node.getID(); // Store the node ID before removing it
      graph.removeItem(node); // Remove the node
      console.log(`Node ${nodeId} deleted.`); // Use the stored node ID for logging
      contextMenu.style.display = 'none'; // Hide the context menu
    };
  });

  graph.on('edge:contextmenu', (event) => {
    const edge = event.item;

    if (!edge) {
      console.warn('Right-clicked on a null edge. Ignoring.');
      return; // Exit if the edge is null
    }

    graph.removeItem(edge); // Remove the edge
    console.log(`Edge ${edge.getID()} deleted.`);
  });

  graph.on('canvas:click', () => {
    graph.findAllByState('node', 'selected').forEach((node) => {
      graph.setItemState(node, 'selected', false);
    });
    graph.findAllByState('edge', 'selected').forEach((edge) => {
      graph.setItemState(edge, 'selected', false);
    });
    contextMenu.style.display = 'none';
  });

  graph.on('aftercreateedge', (event) => {
    const { edge } = event;
    const model = edge.getModel();
    if (!model.source || !model.target) {
      graph.removeItem(edge); // Remove invalid edges
      console.error('Invalid edge created. Source or target is missing.');
    } else {
      console.log('Edge created:', model);
    }
  });
}

// Fetch the default graph data on page load
fetch('./graph-data.json')
  .then((response) => response.json())
  .then((data) => {
    console.log('Default graph data loaded:', data); // Debugging log
    initializeGraph(data);
  })
  .catch((error) => {
    console.error('Failed to load graph data:', error);
  });

// Map categories to types
const categoryToTypeMap = {
  1: 'circle',
  2: 'triangle',
  3: 'square',
  4: 'trapezoid',
};

// Add drag-and-drop functionality
const toolboxItems = document.querySelectorAll('.toolbox-item');
toolboxItems.forEach((item) => {
  item.addEventListener('dragstart', (event) => {
    const category = event.target.dataset.category; // Get the category
    const type = categoryToTypeMap[category]; // Map category to type
    const label = event.target.dataset.label; // Get the explanation text
    event.dataTransfer.setData('type', type); // Shape type
    event.dataTransfer.setData('label', label); // Explanation text
    event.dataTransfer.setData('category', category); // Category (1, 2, 3, 4)
  });
  // Double-click to add node at center of canvas
  item.addEventListener('dblclick', (event) => {
    const category = event.currentTarget.dataset.category;
    const type = categoryToTypeMap[category];
    const label = event.currentTarget.dataset.label;

    if (!graph || !type) return;

    // Compute center point of the graph container in client coordinates
    const containerEl = document.getElementById('container');
    const rect = containerEl.getBoundingClientRect();
    const clientX = rect.left + rect.width / 2;
    const clientY = rect.top + rect.height / 2;

    // Convert client coordinates to graph point
    const point = graph.getPointByClient(clientX, clientY);

    const id = `node-${Date.now()}`;
    graph.addItem('node', {
      id,
      label,
      x: point.x,
      y: point.y,
      type,
    });
  });
});

document.getElementById('container').addEventListener('dragover', (event) => {
  event.preventDefault(); // Allow dropping
});

document.getElementById('container').addEventListener('drop', (event) => {
  event.preventDefault();
  const type = event.dataTransfer.getData('type'); // Shape type
  const label = event.dataTransfer.getData('label'); // Explanation text
  const category = event.dataTransfer.getData('category'); // Category (1, 2, 3, 4)
  const point = graph.getPointByClient(event.clientX, event.clientY);

  if (type && category) {
    const id = `node-${Date.now()}`;
    graph.addItem('node', {
      id,
      label, // Use the explanation text as the node label
      x: point.x,
      y: point.y,
      type, // Use the type to determine the shape (circle, square, triangle, trapezoid)
    });
  }
});

// Enable deleting nodes and edges
document.addEventListener('keydown', (event) => {
  if (event.key === 'Delete' || event.key === 'Backspace') {
    const selectedItems = graph.findAllByState('node', 'selected').concat(
      graph.findAllByState('edge', 'selected')
    );
    selectedItems.forEach((item) => {
      graph.removeItem(item);
    });
  }
});

// Create a context menu element
const contextMenu = document.createElement('div');
contextMenu.id = 'context-menu';
contextMenu.style.position = 'absolute';
contextMenu.style.display = 'none';
contextMenu.style.backgroundColor = '#fff';
contextMenu.style.border = '1px solid #ccc';
contextMenu.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.15)';
contextMenu.style.padding = '5px';
contextMenu.style.zIndex = '1000';
document.body.appendChild(contextMenu);

// Add "删除" button to the context menu
const deleteButton = document.createElement('div');
deleteButton.textContent = '删除';
deleteButton.style.cursor = 'pointer';
deleteButton.style.padding = '5px';
deleteButton.style.textAlign = 'center';
deleteButton.style.color = '#f5222d';
deleteButton.style.fontWeight = 'bold';
deleteButton.onmouseover = () => (deleteButton.style.backgroundColor = '#f5f5f5');
deleteButton.onmouseout = () => (deleteButton.style.backgroundColor = '#fff');
contextMenu.appendChild(deleteButton);

// Add event listener for the "Load JSON File" menu option
document.getElementById('load-json').addEventListener('click', () => {
  console.log('Load JSON File menu option clicked'); // Debugging log
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.json';
  input.onchange = (event) => {
    const file = event.target.files[0];
    if (file) {
      console.log('File selected:', file.name); // Debugging log
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result);
          console.log('Parsed JSON data:', data); // Debugging log
          initializeGraph(data); // Reinitialize the graph with the loaded data
        } catch (err) {
          console.error('Invalid JSON file:', err);
        }
      };
      reader.readAsText(file);
    }
  };
  input.click();
});

// Add event listener for the "Save JSON File" menu option
document.getElementById('save-json').addEventListener('click', async () => {
  console.log('Save JSON File menu option clicked'); // Debugging log

  if (!graph) {
    console.error('Graph is not initialized. Cannot save data.');
    return;
  }

  // Get the current graph data
  const data = graph.save();
  console.log('Graph data to save:', data); // Debugging log

  // Convert the data to a JSON string
  const jsonData = JSON.stringify(data, null, 2);

  try {
    // Use the File System Access API to show a save file dialog
    const fileHandle = await window.showSaveFilePicker({
      suggestedName: 'graph-data.json',
      types: [
        {
          description: 'JSON Files',
          accept: { 'application/json': ['.json'] },
        },
      ],
    });

    // Create a writable stream and write the JSON data to the file
    const writable = await fileHandle.createWritable();
    await writable.write(jsonData);
    await writable.close();

    console.log('File saved successfully.');
  } catch (error) {
    if (error.name === 'AbortError' || error.name === 'DOMException') {
      console.warn('Save operation was canceled by the user.');
    } else {
      console.error('Failed to save file:', error);
    }
  }
});

// Splitter resize logic: support left or right mouse button drag to resize the toolbox
const splitter = document.getElementById('splitter');
if (splitter) {
  let isDragging = false;
  let startX = 0;
  let startWidth = 0;

  const toolboxEl = document.getElementById('toolbox');
  const minWidth = 200; // minimum toolbox width
  const maxWidth = Math.max(window.innerWidth - 200, 800); // maximum toolbox width

  const onMouseMove = (e) => {
    if (!isDragging) return;
    // Use clientX from the mouse event
    const dx = e.clientX - startX;
    let newWidth = startWidth + dx;
    if (newWidth < minWidth) newWidth = minWidth;
    if (newWidth > maxWidth) newWidth = maxWidth;
    toolboxEl.style.width = `${newWidth}px`;
    // Trigger graph resize so it keeps fitting the container
    if (graph && typeof graph.changeSize === 'function') {
      graph.changeSize(window.innerWidth - newWidth - splitter.offsetWidth, window.innerHeight - 50);
    } else if (graph) {
      graph.updateLayout && graph.updateLayout();
    }
  };

  const onMouseUp = () => {
    if (!isDragging) return;
    isDragging = false;
    document.body.style.cursor = '';
    document.body.style.userSelect = '';
    document.removeEventListener('mousemove', onMouseMove);
    document.removeEventListener('mouseup', onMouseUp);
  };

  splitter.addEventListener('mousedown', (e) => {
    // Support left (button 0) and right (button 2) mouse buttons for dragging
    if (e.button !== 0 && e.button !== 2) return;
    e.preventDefault();
    isDragging = true;
    startX = e.clientX;
    startWidth = parseInt(window.getComputedStyle(toolboxEl).width, 10);
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
  });

  // Prevent context menu on splitter so right-drag can be used
  splitter.addEventListener('contextmenu', (e) => {
    e.preventDefault();
  });

  // Handle window resize to keep toolbox reasonable
  window.addEventListener('resize', () => {
    const currentWidth = parseInt(window.getComputedStyle(toolboxEl).width, 10);
    const limit = Math.max(window.innerWidth - 200, 300);
    if (currentWidth > limit) {
      toolboxEl.style.width = `${limit}px`;
    }
  });
}