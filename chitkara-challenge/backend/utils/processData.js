function processData(data) {

    const invalidEntries = [];
    const duplicateEdges = [];

    const seenEdges = new Set();
    const childToParent = new Map();

    // Directed graph
    const graph = {};

    // Undirected graph (for finding connected components)
    const undirected = {};

    // ========================================
    // STEP 1: VALIDATION + GRAPH CONSTRUCTION
    // ========================================

    for (let entry of data) {

        entry = entry.trim();

        // Check format: X->Y
        if (!/^[A-Z]->[A-Z]$/.test(entry)) {
            invalidEntries.push(entry);
            continue;
        }

        const [parent, child] = entry.split("->");

        // Self-loop invalid
        if (parent === child) {
            invalidEntries.push(entry);
            continue;
        }

        // Duplicate edge
        if (seenEdges.has(entry)) {

            if (!duplicateEdges.includes(entry)) {
                duplicateEdges.push(entry);
            }

            continue;
        }

        seenEdges.add(entry);

        // Multi-parent rule
        // First parent wins
        if (childToParent.has(child)) {
            continue;
        }

        childToParent.set(child, parent);

        // Build directed graph

        if (!graph[parent]) graph[parent] = [];
        if (!graph[child]) graph[child] = [];

        graph[parent].push(child);

        // Build undirected graph

        if (!undirected[parent]) undirected[parent] = [];
        if (!undirected[child]) undirected[child] = [];

        undirected[parent].push(child);
        undirected[child].push(parent);
    }

    const hierarchies = [];

    // ========================================
    // STEP 2: FIND CONNECTED COMPONENTS
    // ========================================

    const visited = new Set();

    function dfsComponent(node, component) {

        visited.add(node);
        component.push(node);

        for (let neighbour of undirected[node]) {

            if (!visited.has(neighbour)) {
                dfsComponent(neighbour, component);
            }
        }
    }

    // ========================================
    // STEP 3: CYCLE DETECTION
    // ========================================

    function detectCycle(node, visiting, visitedCycle, componentSet) {

        visiting.add(node);

        for (let neighbour of graph[node]) {

            // Ignore nodes outside component
            if (!componentSet.has(neighbour)) continue;

            if (visiting.has(neighbour)) {
                return true;
            }

            if (!visitedCycle.has(neighbour)) {

                if (
                    detectCycle(
                        neighbour,
                        visiting,
                        visitedCycle,
                        componentSet
                    )
                ) {
                    return true;
                }
            }
        }

        visiting.delete(node);
        visitedCycle.add(node);

        return false;
    }

    // ========================================
    // STEP 4: BUILD TREE
    // ========================================

    function buildTree(node) {

        const obj = {};

        for (let child of graph[node]) {
            obj[child] = buildTree(child);
        }

        return obj;
    }

    // ========================================
    // STEP 5: DEPTH
    // ========================================

    function getDepth(node) {

        if (graph[node].length === 0) {
            return 1;
        }

        let maxDepth = 0;

        for (let child of graph[node]) {
            maxDepth = Math.max(
                maxDepth,
                getDepth(child)
            );
        }

        return maxDepth + 1;
    }

    // ========================================
    // STEP 6: PROCESS EVERY COMPONENT
    // ========================================

    for (let node in undirected) {

        if (visited.has(node)) continue;

        const component = [];

        dfsComponent(node, component);

        const componentSet = new Set(component);

        // Find roots
        const roots = component.filter(
            n => !childToParent.has(n)
        );

        let root;

        // Pure cycle => no root
        if (roots.length === 0) {

            component.sort();
            root = component[0];
        }
        else {

            roots.sort();
            root = roots[0];
        }

        // Detect cycle in whole component

        let hasCycle = false;

        const visitedCycle = new Set();

        for (let n of component) {

            if (!visitedCycle.has(n)) {

                if (
                    detectCycle(
                        n,
                        new Set(),
                        visitedCycle,
                        componentSet
                    )
                ) {

                    hasCycle = true;
                    break;
                }
            }
        }

        // Cycle case

        if (hasCycle) {

            hierarchies.push({
                root,
                tree: {},
                has_cycle: true
            });

            continue;
        }

        // Build tree

        const tree = {};
        tree[root] = buildTree(root);

        hierarchies.push({
            root,
            tree,
            depth: getDepth(root)
        });
    }

    // ========================================
    // STEP 7: SUMMARY
    // ========================================

    let totalTrees = 0;
    let totalCycles = 0;

    let largestTreeRoot = "";
    let maxDepth = -1;

    for (let item of hierarchies) {

        if (item.has_cycle) {

            totalCycles++;
        }
        else {

            totalTrees++;

            if (
                item.depth > maxDepth ||
                (
                    item.depth === maxDepth &&
                    item.root < largestTreeRoot
                )
            ) {

                maxDepth = item.depth;
                largestTreeRoot = item.root;
            }
        }
    }

    // ========================================
    // FINAL RESPONSE
    // ========================================

    return {

        user_id: "Jiya Mehta",

        email_id: "jiya0704.be23@chitkara.edu.in",

        college_roll_number: "2310990704",

        hierarchies,

        invalid_entries: invalidEntries,

        duplicate_edges: duplicateEdges,

        summary: {

            total_trees: totalTrees,

            total_cycles: totalCycles,

            largest_tree_root: largestTreeRoot
        }
    };
}

module.exports = processData;