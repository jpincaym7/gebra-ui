'use client';
import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { MathEvaluator } from './MathEvaluator';

export const QuickCalculator: React.FC = () => {
  const [expression, setExpression] = useState('');

  const handleClear = () => {
    setExpression('');
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 space-y-6">
      {/* Input */}
      <div className="relative">
        <input
          type="text"
          value={expression}
          onChange={(e) => setExpression(e.target.value)}
          placeholder="2+2, sqrt(16), sin(pi/2)..."
          className="w-full px-5 py-4 pr-12 text-base border border-gray-300 rounded-lg font-mono bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
          autoComplete="off"
        />
        {expression && (
          <button
            onClick={handleClear}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Result */}
      {expression.trim() && (
        <div className="mt-8 px-3 py-3 bg-gray-50 rounded-lg border border-gray-100">
          <MathEvaluator expression={expression} />
        </div>
      )}
    </div>
  );
};

export default QuickCalculator;
