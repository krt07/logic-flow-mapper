/**
 * Node Editor Component
 * Handles individual node editing and interaction
 */

import React, { useState } from 'react';
import { Trash2, Link2, Unlink, ChevronDown, ChevronRight } from 'lucide-react';
import { NodeId, LogicNode } from '../types';
import { useLogicStore } from '../store';

interface NodeEditorProps {
  node: LogicNode;
  isSelected: boolean;
  hasError: boolean;
  allNodeIds: NodeId[];
}

export const NodeEditor: React.FC<NodeEditorProps> = ({
  node,
  isSelected,
  hasError,
  allNodeIds,
}) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [isLinking, setIsLinking] = useState(false);
  const [conditionInput, setConditionInput] = useState(node.condition);

  const {
    updateNode,
    deleteNode,
    addNode,
    linkNodes,
    unlinkNodes,
    selectNode,
    validate,
  } = useLogicStore();

  const handleConditionChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setConditionInput(e.target.value);
  };

  const handleConditionBlur = () => {
    updateNode(node.id, conditionInput);
  };

  const handleAddChild = () => {
    addNode(node.id);
  };

  const handleLink = (targetId: NodeId) => {
    if (linkNodes(node.id, targetId)) {
      setIsLinking(false);
    }
  };

  const handleUnlink = () => {
    unlinkNodes(node.id);
  };

  const handleDelete = () => {
    if (window.confirm('Delete this node and all its children?')) {
      deleteNode(node.id);
    }
  };

  const linkableNodes = allNodeIds.filter(
    (id) => id !== node.id && !node.childrenIds.includes(id)
  );

  return (
    <div
      className={`
        border-2 rounded-lg p-4 mb-3 cursor-pointer transition-all
        ${isSelected ? 'border-blue-500 bg-blue-50' : 'border-gray-300 bg-white'}
        ${hasError ? 'border-red-500 bg-red-50' : ''}
        hover:shadow-md
      `}
      onClick={() => selectNode(node.id)}
    >
      {/* Header with condition input */}
      <div className="flex items-center gap-2 mb-3">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="p-1 hover:bg-gray-200 rounded transition-colors"
        >
          {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
        </button>

        <input
          type="text"
          value={conditionInput}
          onChange={handleConditionChange}
          onBlur={handleConditionBlur}
          placeholder="Enter condition (e.g., user.age > 18)"
          className={`
            flex-1 px-3 py-2 border rounded font-mono text-sm
            ${hasError ? 'border-red-300 bg-red-100' : 'border-gray-300'}
            focus:outline-none focus:ring-2 focus:ring-blue-500
          `}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              handleConditionBlur();
            }
          }}
        />

        <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
          Depth: {node.depth}
        </span>
      </div>

      {/* Action buttons */}
      <div className="flex flex-wrap gap-2 mb-3">
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleAddChild();
          }}
          className="px-3 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600 transition-colors"
        >
          + Add If-Then
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsLinking(!isLinking);
          }}
          className={`
            px-3 py-1 rounded text-sm transition-colors flex items-center gap-1
            ${
              isLinking
                ? 'bg-purple-600 text-white'
                : 'bg-purple-500 text-white hover:bg-purple-600'
            }
          `}
          title="Link to another node"
        >
          <Link2 size={14} /> Link
        </button>
                                          
        {node.linkedNodeId && (
          <button    
            onClick={(e) => {
              e.stopPropagation();
              handleUnlink();
            }}      
            className="px-3 py-1 bg-orange-500 text-white rounded text-sm hover:bg-orange-600 transition-colors flex items-center gap-1"
            title="Unlink from node"
          >
            <Unlink size={14} /> Unlink
          </button>
        )}         

        <button
          onClick={(e) => {
            e.stopPropagation();
            handleDelete();
          }}
          className="px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600 transition-colors flex items-center gap-1"
          title="Delete this node"
        >
          <Trash2 size={14} /> Delete
        </button>
      </div>

      {/* Link target selector */}
      {isLinking && linkableNodes.length > 0 && (
        <div className="mb-3 p-2 bg-purple-50 border border-purple-200 rounded">
          <p className="text-xs text-purple-700 mb-2 font-medium">
            Select a node to link to:
          </p>
          <div className="flex flex-wrap gap-2">
            {linkableNodes.map((id) => (
              <button
                key={id as string}
                onClick={(e) => {
                  e.stopPropagation();
                  handleLink(id);
                }}
                className="px-2 py-1 bg-purple-200 text-purple-800 rounded text-xs hover:bg-purple-300 transition-colors"
              >
                {(id as string).substring(0, 10)}...
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Linked node info */}
      {node.linkedNodeId && (
        <div className="mb-3 p-2 bg-blue-50 border border-blue-200 rounded text-xs">
          <span className="text-blue-700 font-medium">
            Linked to: {(node.linkedNodeId as string).substring(0, 15)}...
          </span>
        </div>
      )}

      {/* Children rendering (recursive) */}
      {isExpanded && node.childrenIds.length > 0 && (
        <div className="ml-4 border-l-2 border-gray-300 pl-3">
          {node.childrenIds.map((childId) => (
            <NodeEditorContainer key={childId as string} nodeId={childId} />
          ))}
        </div>
      )}
    </div>
  );
};

/**
 * Container component to handle node lookup from store
 */
interface NodeEditorContainerProps {
  nodeId: NodeId;
}

const NodeEditorContainer: React.FC<NodeEditorContainerProps> = ({ nodeId }) => {
  const nodes = useLogicStore((state) => state.nodes);
  const selectedNodeId = useLogicStore((state) => state.selectedNodeId);
  const validationResult = useLogicStore((state) => state.validationResult);

  const node = nodes[nodeId as string];
  if (!node) return null;

  const hasError = validationResult?.cycleNodes.includes(nodeId) ?? false;
  const allNodeIds = Object.keys(nodes).map((id) => id as unknown as NodeId);

  return (
    <NodeEditor
      node={node}
      isSelected={selectedNodeId === nodeId}
      hasError={hasError}
      allNodeIds={allNodeIds}
    />
  );
};

export default NodeEditorContainer;
