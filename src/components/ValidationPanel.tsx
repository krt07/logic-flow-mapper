/**
 * Validation Panel Component
 * Displays validation results and cycle information
 */

import React from 'react';
import { AlertCircle, CheckCircle, Info } from 'lucide-react';
import { ValidationResult } from '../types';

interface ValidationPanelProps {
  validationResult: ValidationResult | null;
  simulateLogic: () => boolean;
}

export const ValidationPanel: React.FC<ValidationPanelProps> = ({
  validationResult,
  simulateLogic,
}) => {
  if (!validationResult) {
    return (
      <div className="bg-gray-50 border border-gray-300 rounded-lg p-4">
        <p className="text-gray-600 text-sm">Create or select a node to validate</p>
      </div>
    );
  }

  const isSimulationEnabled = simulateLogic();

  return (
    <div
      className={`
        border-2 rounded-lg p-4 transition-all
        ${
          validationResult.isValid
            ? 'border-green-400 bg-green-50'
            : 'border-red-400 bg-red-50'
        }
      `}
    >
      {/* Status Header */}
      <div className="flex items-center gap-3 mb-4">
        {validationResult.isValid ? (
          <>
            <CheckCircle className="text-green-600" size={24} />
            <div>
              <h3 className="font-semibold text-green-800">Logic is Valid</h3>
              <p className="text-xs text-green-700">No cycles detected</p>
            </div>
          </>
        ) : (
          <>
            <AlertCircle className="text-red-600" size={24} />
            <div>
              <h3 className="font-semibold text-red-800">Logic Loop Detected</h3>
              <p className="text-xs text-red-700">
                {validationResult.errorMessage || 'Invalid logic structure'}
              </p>
            </div>
          </>
        )}
      </div>

      {/* Cycle Information */}
      {!validationResult.isValid && validationResult.cycleEdge && (
        <div className="mb-4 p-3 bg-red-100 border border-red-300 rounded">
          <div className="flex items-center gap-2 mb-2">
            <Info size={16} className="text-red-600" />
            <span className="font-mono text-sm text-red-800">
              Cycle: {(validationResult.cycleEdge.from as string).substring(0, 12)}... →{' '}
              {(validationResult.cycleEdge.to as string).substring(0, 12)}...
            </span>
          </div>
          {validationResult.cycleNodes.length > 0 && (
            <div className="text-xs text-red-700 ml-6">
              <p className="font-medium mb-1">Affected nodes:</p>
              <ul className="list-disc pl-5 space-y-1">
                {validationResult.cycleNodes.map((nodeId) => (
                  <li key={nodeId as string}>
                    {(nodeId as string).substring(0, 20)}...
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Simulate Button */}
      <button
        onClick={simulateLogic}
        disabled={!isSimulationEnabled}
        className={`
          w-full px-4 py-2 rounded font-semibold transition-all
          ${
            isSimulationEnabled
              ? 'bg-blue-600 text-white hover:bg-blue-700 cursor-pointer'
              : 'bg-gray-400 text-gray-600 cursor-not-allowed'
          }
        `}
        title={
          isSimulationEnabled
            ? 'Simulate the logic flow'
            : 'Cannot simulate: Logic has errors'
        }
      >
        {isSimulationEnabled ? '▶ Simulate Logic' : '⊘ Errors Found'}
      </button>

      {/* Info message */}
      <p className="text-xs text-gray-600 mt-2 text-center">
        {validationResult.isValid
          ? 'Your logic flow is ready for testing'
          : 'Fix the detected cycles to enable simulation'}
      </p>
    </div>
  );
};

export default ValidationPanel;
