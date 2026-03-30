/**
 * Core data structures and types for the Logic Flow Mapper
 */

export type NodeId = string & { readonly __brand: 'NodeId' };

export const createNodeId = (id: string): NodeId => id as NodeId;

export interface LogicNode {
  id: NodeId;
  condition: string;
  childrenIds: NodeId[];
  linkedNodeId: NodeId | null;
  parentId: NodeId | null;
  depth: number;
}

export interface ValidationResult {
  isValid: boolean;
  hasLoop: boolean;
  cycleNodes: NodeId[];
  cycleEdge?: {
    from: NodeId;
    to: NodeId;
  };
  errorMessage?: string;
}

export interface NodeMap {
  [key: string]: LogicNode;
}

export interface AppState {
  nodes: NodeMap;
  rootNodeId: NodeId | null;
  selectedNodeId: NodeId | null;
  validationResult: ValidationResult | null;
}
