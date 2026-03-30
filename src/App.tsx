/**
 * Main Application Component
 */

import React from 'react';
import { Plus, RotateCcw } from 'lucide-react';
import { useLogicStore } from './store';
import NodeEditorContainer from './components/NodeEditor';
import ValidationPanel from './components/ValidationPanel';

export const App: React.FC = () => {
  const {
    nodes,
    rootNodeId,
    validationResult,
    selectedNodeId,
    addNode,
    selectNode,
    reset,
    simulateLogic,
  } = useLogicStore();

  const handleAddRootNode = () => {
    addNode(null);
  };

  const handleReset = () => {
    if (window.confirm('Reset all logic? This cannot be undone.')) {
      reset();
    }
  };

  const handleSimulate = (): boolean => {
    const canSimulate = simulateLogic();
    if (canSimulate) {
      alert('✓ Logic simulation successful!\n\nNo cycles detected. Your logic flow is valid.');
    } else {
      alert('✗ Simulation failed.\n\nPlease fix the detected cycles first.');
    }
    return canSimulate;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-md border-b-4 border-blue-600">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-800">
                Logic Flow Mapper
              </h1>
              <p className="text-gray-600 mt-1">
                Build recursive logic with real-time cycle detection
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleAddRootNode}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2 font-semibold"
                title="Add a new root-level logic node"
              >
                <Plus size={18} /> New Logic
              </button>
              <button
                onClick={handleReset}
                className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors flex items-center gap-2 font-semibold"
                title="Reset the entire workspace"
              >
                <RotateCcw size={18} /> Reset
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Node Editor */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Logic Builder
              </h2>

              {rootNodeId && nodes[rootNodeId as string] ? (
                <div className="space-y-2">
                  <NodeEditorContainer nodeId={rootNodeId} />
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-gray-500 text-lg mb-4">
                    No logic created yet
                  </p>
                  <button
                    onClick={handleAddRootNode}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                  >
                    Create Your First Logic Node
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right: Validation Panel */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Validation
              </h2>
              <ValidationPanel
                validationResult={validationResult}
                simulateLogic={handleSimulate}
              />

              {/* Stats */}
              <div className="mt-6 pt-6 border-t border-gray-300 space-y-3">
                <div>
                  <p className="text-sm text-gray-600">Total Nodes</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {Object.keys(nodes).length}
                  </p>
                </div>
                {validationResult?.hasLoop && (
                  <div>
                    <p className="text-sm text-gray-600">Affected Nodes</p>
                    <p className="text-2xl font-bold text-red-600">
                      {validationResult.cycleNodes.length}
                    </p>
                  </div>
                )}
                {selectedNodeId && nodes[selectedNodeId as string] && (
                  <div>
                    <p className="text-sm text-gray-600">Selected Depth</p>
                    <p className="text-2xl font-bold text-purple-600">
                      {nodes[selectedNodeId as string]?.depth || 0}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

       </div>
  );
};

export default App;
