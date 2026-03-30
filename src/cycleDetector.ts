/**
 * Cycle Detection Engine using Depth-First Search (DFS)
 * Optimized for performance with memoization
 */

import { NodeId, LogicNode, ValidationResult, NodeMap } from './types';

interface DFSState {
  visited: Set<string>;
  recursionStack: Set<string>;
  cycleNodes: NodeId[];
  cycleEdge?: { from: NodeId; to: NodeId };
}

/**
 * Detects cycles in the logic graph using DFS
 * Time Complexity: O(V + E) where V is nodes and E is edges
 * Space Complexity: O(V) for recursion stack
 */
export class CycleDetector {
  private state: DFSState;
  private nodes: NodeMap;
  private memoizedResults: Map<string, boolean> = new Map();

  constructor(nodes: NodeMap) {
    this.nodes = nodes;
    this.state = {
      visited: new Set(),
      recursionStack: new Set(),
      cycleNodes: [],
    };
  }

  /**
   * Main validation method
   */
  validate(rootNodeId: NodeId | null): ValidationResult {
    if (!rootNodeId) {
      return {
        isValid: true,
        hasLoop: false,
        cycleNodes: [],
      };
    }

    this.state = {
      visited: new Set(),
      recursionStack: new Set(),
      cycleNodes: [],
    };

    this.dfs(rootNodeId);

    if (this.state.cycleNodes.length > 0) {
      return {
        isValid: false,
        hasLoop: true,
        cycleNodes: this.state.cycleNodes,
        cycleEdge: this.state.cycleEdge,
        errorMessage: `Logic loop detected: ${this.state.cycleEdge?.from} → ${this.state.cycleEdge?.to}`,
      };
    }

    return {
      isValid: true,
      hasLoop: false,
      cycleNodes: [],
    };
  }

  /**
   * DFS implementation with cycle detection
   */
  private dfs(nodeId: NodeId): boolean {
    const nodeKey = nodeId as string;

    // Check memoization first
    if (this.memoizedResults.has(nodeKey)) {
      return this.memoizedResults.get(nodeKey)!;
    }

    const node = this.nodes[nodeKey];
    if (!node) {
      this.memoizedResults.set(nodeKey, true);
      return true; // Safe node (doesn't exist)
    }

    // Cycle detected: node already in current recursion path
    if (this.state.recursionStack.has(nodeKey)) {
      this.state.cycleEdge = { from: nodeId, to: nodeId };
      this.state.cycleNodes.push(nodeId);
      return false;
    }

    if (this.state.visited.has(nodeKey)) {
      return true; // Already processed, no cycle
    }

    this.state.visited.add(nodeKey);
    this.state.recursionStack.add(nodeKey);

    let hasCycle = false;

    // Check all children
    for (const childId of node.childrenIds) {
      if (!this.dfs(childId)) {
        this.state.cycleEdge = { from: nodeId, to: childId };
        hasCycle = true;
        break;
      }
    }

    // Check linked node
    if (!hasCycle && node.linkedNodeId) {
      const linkedKey = node.linkedNodeId as string;
      if (this.state.recursionStack.has(linkedKey)) {
        this.state.cycleEdge = { from: nodeId, to: node.linkedNodeId };
        this.state.cycleNodes.push(nodeId);
        this.state.cycleNodes.push(node.linkedNodeId);
        hasCycle = true;
      } else if (!this.dfs(node.linkedNodeId)) {
        this.state.cycleEdge = { from: nodeId, to: node.linkedNodeId };
        hasCycle = true;
      }
    }

    this.state.recursionStack.delete(nodeKey);
    this.memoizedResults.set(nodeKey, !hasCycle);

    return !hasCycle;
  }

  /**
   * Validate all nodes in the graph
   */
  validateAll(): ValidationResult {
    const rootNodes = this.findRootNodes();

    for (const rootId of rootNodes) {
      const result = this.validate(rootId);
      if (!result.isValid) {
        return result;
      }
    }

    return {
      isValid: true,
      hasLoop: false,
      cycleNodes: [],
    };
  }

  /**
   * Find all root nodes (nodes with no parent)
   */
  private findRootNodes(): NodeId[] {
    return Object.values(this.nodes)
      .filter((node) => !node.parentId)
      .map((node) => node.id);
  }

  /**
   * Clear memoization cache
   */
  clearCache(): void {
    this.memoizedResults.clear();
  }
}

/**
 * Utility function for cycle detection
 */
export const detectCycles = (nodes: NodeMap, rootNodeId: NodeId | null): ValidationResult => {
  const detector = new CycleDetector(nodes);
  return detector.validate(rootNodeId);
};

/**
 * Check if linking two nodes would create a cycle
 */
export const wouldLinkCreateCycle = (
  nodes: NodeMap,
  sourceNodeId: NodeId,
  targetNodeId: NodeId
): boolean => {
  // Create a temporary link and check for cycles
  const tempNode = { ...nodes[sourceNodeId as string] };
  tempNode.linkedNodeId = targetNodeId;

  const tempNodes = { ...nodes };
  tempNodes[sourceNodeId as string] = tempNode;

  const detector = new CycleDetector(tempNodes);
  const result = detector.validate(sourceNodeId);

  return !result.isValid;
};
