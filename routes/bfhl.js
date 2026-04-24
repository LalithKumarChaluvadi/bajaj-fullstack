const express = require("express");
const router = express.Router();

router.post("/", (req, res) => {

  const input = req.body.data || [];

  let validEdges = [];
  let invalid_entries = [];
  let duplicate_edges = [];

  let seen = new Set();

  // Step 1: Validate input
  input.forEach(item => {
    let edge = item.trim();

    if (!/^[A-Z]->[A-Z]$/.test(edge) || edge[0] === edge[3]) {
      invalid_entries.push(item);
    } else {
      if (seen.has(edge)) {
        if (!duplicate_edges.includes(edge)) {
          duplicate_edges.push(edge);
        }
      } else {
        seen.add(edge);
        validEdges.push(edge);
      }
    }
  });

  // Step 2: Build graph
  let graph = {};
  let childNodes = new Set();

  validEdges.forEach(edge => {
    let [parent, child] = edge.split("->");

    if (!graph[parent]) {
      graph[parent] = {};
    }

    graph[parent][child] = {};
    childNodes.add(child);
  });

  // Step 3: Find roots
  let roots = Object.keys(graph).filter(node => !childNodes.has(node));

  let hierarchies = [];
  let total_cycles = 0;

  // Step 4: Detect cycle
  function hasCycle(node, visited = new Set()) {
    if (visited.has(node)) return true;
    if (!graph[node]) return false;

    visited.add(node);

    for (let child in graph[node]) {
      if (hasCycle(child, visited)) return true;
    }

    visited.delete(node);
    return false;
  }

  // Step 5: Build tree
  function buildTree(node) {
    let obj = {};
    for (let child in graph[node] || {}) {
      obj[child] = buildTree(child);
    }
    return obj;
  }

  // Step 6: Depth
  function getDepth(node) {
    if (!graph[node]) return 1;

    let max = 0;
    for (let child in graph[node]) {
      max = Math.max(max, getDepth(child));
    }
    return max + 1;
  }

  // Step 7: Create output
  Object.keys(graph).forEach(node => {

    if (hasCycle(node)) {
      hierarchies.push({
        root: node,
        tree: {},
        has_cycle: true
      });
      total_cycles++;
    } else if (roots.includes(node)) {
      let tree = {};
      tree[node] = buildTree(node);

      hierarchies.push({
        root: node,
        tree: tree,
        depth: getDepth(node)
      });
    }

  });

  // Step 8: Summary
  let largest_tree_root = "";
  let maxDepth = 0;

  hierarchies.forEach(h => {
    if (!h.has_cycle && h.depth > maxDepth) {
      maxDepth = h.depth;
      largest_tree_root = h.root;
    }
  });

  res.json({
    user_id: "lalith_24042002",
    email_id: "your_email@srm.edu",
    college_roll_number: "your_roll",
    hierarchies: hierarchies,
    invalid_entries: invalid_entries,
    duplicate_edges: duplicate_edges,
    summary: {
      total_trees: hierarchies.filter(h => !h.has_cycle).length,
      total_cycles: total_cycles,
      largest_tree_root: largest_tree_root
    }
  });

});

module.exports = router;