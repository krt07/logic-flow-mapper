/**
 * Zustand State Management Store
 * Optimized for performance with normalized state structure
 */

import { create } from 'zustand';
import {
  NodeId,
  LogicNode,
  ValidationResult,
  NodeMap,
  createNodeId,
} from './types';
import { detectCycles, wouldLinkCreateCycle } from './cycleDetector';

interface StoreState {
  nodes: NodeMap;
  rootNodeId: NodeId | null;
  selectedNodeId: NodeId | null;
  validationResult: ValidationResult | null;
  
  // Actions
  addNode: (parentId: NodeId | null, condition?: string) => NodeId;
  updateNode: (id: NodeId, condition: string) => void;
  deleteNode: (id: NodeId) => void;
  linkNodes: (sourceId: NodeId, targetId: NodeId) => boolean;
  unlinkNodes: (sourceId: NodeId) => void;
  selectNode: (id: NodeId | null) => void;
  validate: () => void;
  simulateLogic: () => boolean;
  reset: () => void;
}

const initialState = {
  nodes: {},
  rootNodeId: null,
  selectedNodeId: null,
  validationResult: null,
};

export const useLogicStore = create<StoreState>((set, get) => ({
  ...initialState,

  addNode: (parentId, condition = '') => {
      const nodeId = createNodeId(`node-${Date.now()}-${Math.random()}`);
      const currentNodes = get().nodes;
      const depth = parentId && currentNodes[parentId as string]
        ? currentNodes[parentId as string].depth + 1
        : 0;

      const newNode: LogicNode = {
        id: nodeId,
        condition,
        childrenIds: [],
        linkedNodeId: null,
        parentId,
        depth,
      };

      let updatedNodes = { ...currentNodes, [nodeId as string]: newNode };

      // Update parent's children (immutably)
      if (parentId) {
        const parent = currentNodes[parentId as string];
        if (parent) {
          updatedNodes = {
            ...updatedNodes,
            [parentId as string]: {
              ...parent,
              childrenIds: [...parent.childrenIds, nodeId],
            },
          };
        }
      }

      set({
        nodes: updatedNodes,
        rootNodeId: parentId ? get().rootNodeId : nodeId,
      });

      get().validate();
      return nodeId;
    },

    updateNode: (id, condition) => {
      const currentNodes = get().nodes;
      const node = currentNodes[id as string];

      if (node) {
        const updatedNodes = {
          ...currentNodes,
          [id as string]: {
            ...node,
            condition,
          },
        };
        set({ nodes: updatedNodes });
        get().validate();
      }
    },

    deleteNode: (id) => {
      const currentNodes = get().nodes;
      const node = currentNodes[id as string];

      if (!node) return;

      let updatedNodes = { ...currentNodes };

      // Remove from parent's children (immutably)
      if (node.parentId) {
        const parent = currentNodes[node.parentId as string];
        if (parent) {
          updatedNodes = {
            ...updatedNodes,
            [node.parentId as string]: {
              ...parent,
              childrenIds: parent.childrenIds.filter((childId) => childId !== id),
            },
          };
        }
      }

      // Delete the node
      delete updatedNodes[id as string];

      // Update root if necessary
      let newRootId = get().rootNodeId;
      if (id === newRootId) {
        newRootId = null;
      }

      set({
        nodes: updatedNodes,
        rootNodeId: newRootId,
        selectedNodeId: get().selectedNodeId === id ? null : get().selectedNodeId,
      });

      get().validate();
    },

    linkNodes: (sourceId, targetId) => {
      if (sourceId === targetId) return false;

      const currentNodes = get().nodes;
      const sourceNode = currentNodes[sourceId as string];
      const targetNode = currentNodes[targetId as string];

      if (!sourceNode || !targetNode) return false;

      // Check if this would create a cycle
      if (wouldLinkCreateCycle(currentNodes, sourceId, targetId)) {
        set({
          validationResult: {
            isValid: false,
            hasLoop: true,
            cycleNodes: [sourceId, targetId],
            cycleEdge: { from: sourceId, to: targetId },
            errorMessage: `Cannot link: would create a logic loop between ${sourceId} and ${targetId}`,
          },
        });
        return false;
      }

      const updatedNodes = {
        ...currentNodes,
        [sourceId as string]: {
          ...sourceNode,
          linkedNodeId: targetId,
        },
      };
      set({ nodes: updatedNodes });
      get().validate();
      return true;
    },

    unlinkNodes: (sourceId) => {
      const currentNodes = get().nodes;
      const node = currentNodes[sourceId as string];

      if (node) {
        const updatedNodes = {
          ...currentNodes,
          [sourceId as string]: {
            ...node,
            linkedNodeId: null,
          },
        };
        set({ nodes: updatedNodes });
        get().validate();
      }
    },

    selectNode: (id) => {
      set({ selectedNodeId: id });
    },

    validate: () => {
      const { nodes, rootNodeId } = get();
      const validationResult = detectCycles(nodes, rootNodeId);
      set({ validationResult });
    },

    simulateLogic: () => {
      const { validationResult } = get();
      return validationResult?.isValid ?? false;
    },

    reset: () => {
      set(initialState);
    },
  }));
