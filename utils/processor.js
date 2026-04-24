function isValid(edge) {
  const trimmed = edge.trim();
  return /^[A-Z]->[A-Z]$/.test(trimmed) && trimmed[0] !== trimmed[3];
}

function processData(data) {
  const validEdges = new Set();
  const duplicate_edges = [];
  const invalid_entries = [];

  data.forEach((edge) => {
    if (!isValid(edge)) {
      invalid_entries.push(edge);
    } else {
      if (validEdges.has(edge)) {
        if (!duplicate_edges.includes(edge)) {
          duplicate_edges.push(edge);
        }
      } else {
        validEdges.add(edge);
      }
    }
  });

  const edges = Array.from(validEdges).map(e => e.split("->"));

  const children = new Set();
  const graph = {};

  edges.forEach(([p, c]) => {
    if (!graph[p]) graph[p] = {};
    graph[p][c] = {};
    children.add(c);
  });

  const roots = Object.keys(graph).filter(node => !children.has(node));

  const hierarchies = [];

  roots.forEach(root => {
    function build(node) {
      return graph[node] || {};
    }

    hierarchies.push({
      root,
      tree: { [root]: build(root) },
      depth: getDepth(root, graph)
    });
  });

  return {
    user_id: "yourname_01012000",
    email_id: "your@email.com",
    college_roll_number: "yourroll",
    hierarchies,
    invalid_entries,
    duplicate_edges,
    summary: {
      total_trees: hierarchies.length,
      total_cycles: 0,
      largest_tree_root: hierarchies[0]?.root || ""
    }
  };
}

function getDepth(node, graph) {
  if (!graph[node]) return 1;
  let max = 0;
  for (let child in graph[node]) {
    max = Math.max(max, getDepth(child, graph));
  }
  return max + 1;
}

module.exports = processData;