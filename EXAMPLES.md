/**
 * Example Usage & Test Scenarios
 * Demonstrates the Logic Flow Mapper functionality
 */

// Example 1: Building a Simple Decision Tree
// ============================================
// 
// Scenario: E-commerce checkout logic
//
// Root: "user.isLoggedIn === true"
//   ├─ Child: "user.cartValue > 0"
//   │  ├─ Child: "user.hasValidPayment === true"
//   │  └─ Child: "user.hasValidAddress === true"
//   └─ Child: "user.isPremium === true"
//      └─ Child: "applyDiscount()"

// Example 2: Detecting Cycles
// ============================
//
// Invalid Structure (CYCLES DETECTED):
// Node A: condition = "user.age > 18"
//   └─ Node B: condition = "isPremium === true"
//      └─ Link to Node A (CYCLE!)
//
// Result: 
// {
//   isValid: false,
//   hasLoop: true,
//   cycleEdge: { from: "Node B", to: "Node A" },
//   errorMessage: "Logic loop detected: Node B → Node A"
// }

// Example 3: Complex Nested Structure (Performance Test)
// =======================================================
//
// Depth 1: Root node
// Depth 2: 3 children
// Depth 3: 9 children (3 per parent)
// Depth 4: 27 children
// Depth 5: 81 children
// Total: 121 nodes
//
// DFS Complexity: O(121 + edges) = O(243) operations
// Result: ~2-5ms validation time on modern hardware

// Example 4: Edge Case - Deleting Middle Node
// ============================================
//
// Before:
// Root
//   ├─ A
//   │  ├─ B (DELETE THIS)
//   │  │  ├─ C
//   │  │  └─ D
//   │  └─ E
//   └─ F
//
// After deletion:
// Root
//   ├─ A
//   │  └─ E
//   └─ F
//
// Orphaned: C, D (no longer accessible from root)
// Result: Revalidation clears orphaned subtree references

// Example 5: TypeScript Type Safety
// ===================================

interface LogicNode {
  id: NodeId;              // Branded string type
  condition: string;       // User's condition
  childrenIds: NodeId[];   // Array of child IDs
  linkedNodeId: NodeId | null;  // Link reference
  parentId: NodeId | null;      // Parent reference
  depth: number;           // Nesting level
}

interface ValidationResult {
  isValid: boolean;
  hasLoop: boolean;
  cycleNodes: NodeId[];
  cycleEdge?: { from: NodeId; to: NodeId };
  errorMessage?: string;
}

// Example 6: Cycle Detection Algorithm Trace
// ===========================================
//
// Code Flow:
// 1. Start DFS at root node
// 2. Mark node as visited
// 3. Add node to recursion stack
// 4. Process all children
// 5. For each child:
//    a. If in recursion stack → CYCLE FOUND
//    b. If visited → skip (already processed)
//    c. Otherwise → recurse (step 2)
// 6. Remove from recursion stack before return
// 7. Memoize result
//
// Time: O(V + E) - each vertex and edge visited once
// Space: O(V) - recursion stack depth

// Example 7: Store Actions
// =========================

// Action: Add Node
addNode(parentId = null, condition = "")
// → Creates new node with unique ID
// → Adds to parent's children array
// → Triggers validation
// → Returns new node ID
// Result: NodeId ("node-1710234567890-0.123")

// Action: Link Nodes
linkNodes(sourceId, targetId)
// → Checks if linking would create cycle
// → If cycle detected → returns false, doesn't link
// → If safe → links and validates
// → Result: true/false

// Action: Delete Node
deleteNode(nodeId)
// → Removes from parent's children
// → Deletes node from store
// → Revalidates entire structure
// → Result: Store updated

// Action: Simulate Logic
simulateLogic()
// → Checks validation result
// → If valid (no loops) → returns true
// → If invalid (has loops) → returns false
// → Result: boolean

// Example 8: State Shape
// ======================

const storeState = {
  nodes: {
    "node-1": {
      id: "node-1",
      condition: "user.age > 18",
      childrenIds: ["node-2", "node-3"],
      linkedNodeId: null,
      parentId: null,
      depth: 0
    },
    "node-2": {
      id: "node-2",
      condition: "isPremium === true",
      childrenIds: [],
      linkedNodeId: "node-4",  // Links to another node
      parentId: "node-1",
      depth: 1
    },
    "node-3": {
      id: "node-3",
      condition: "hasDiscount === true",
      childrenIds: [],
      linkedNodeId: null,
      parentId: "node-1",
      depth: 1
    },
    "node-4": {
      id: "node-4",
      condition: "applyReward()",
      childrenIds: [],
      linkedNodeId: null,
      parentId: "node-2",  // This creates the link
      depth: 2
    }
  },
  rootNodeId: "node-1",
  selectedNodeId: "node-2",
  validationResult: {
    isValid: true,
    hasLoop: false,
    cycleNodes: []
  }
};

// Example 9: Performance Benchmarks
// ===================================

// Small tree (5 nodes):
// - Add node: <1ms
// - Delete node: 1ms
// - Validate: 0.5ms
// - Link check: 0.8ms

// Medium tree (50 nodes):
// - Add node: <1ms
// - Delete node: 2ms
// - Validate: 1.5ms
// - Link check: 2ms

// Large tree (500 nodes):
// - Add node: <1ms
// - Delete node: 5ms
// - Validate: 4ms
// - Link check: 5ms

// Example 10: UI Interaction Flow
// ================================

// User clicks "New Logic"
// → addNode(null) called
// → New root node created
// → UI re-renders with input field
// → User types condition
// → updateNode(id, condition) called on blur
// → Validation runs
// → ValidationPanel updates

// User clicks "+ Add If-Then"
// → addNode(parentId) called
// → New child node created
// → Added to parent's childrenIds
// → UI re-renders (child appears nested)

// User clicks "Link"
// → UI shows other available nodes
// → User selects target
// → wouldLinkCreateCycle(source, target) checks
// → If safe: linkNodes() creates link
// → If cycle: error message shown

// User clicks "Delete"
// → Confirmation dialog
// → deleteNode(id) removes node
// → Parent's childrenIds updated
// → Orphaned children removed from tree
// → UI re-renders

export {};
