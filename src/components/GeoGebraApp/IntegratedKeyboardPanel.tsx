'use client';
import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { KeyboardPanelProps, KeyboardTab } from './types';
import { KEYBOARD_TABS } from './constants';
import { NumberPad } from './NumberPad';
import { FunctionPad } from './FunctionPad';
import { LetterPad } from './LetterPad';
import { SymbolPad } from './SymbolPad';

export const IntegratedKeyboardPanel: React.FC<KeyboardPanelProps & { onInput: (value: string) => void }> = ({ 
  visible, 
  onClose, 
  onInput 
}) => {
  const [activeTab, setActiveTab] = useState<KeyboardTab>('123');

  const handleInput = (value: string) => {
    onInput(value);
  };

  const renderKeyboardContent = () => {
    switch (activeTab) {
      case '123':
        return <NumberPad onInput={handleInput} />;
      case 'fx':
        return <FunctionPad onInput={handleInput} />;
      case 'abc':
        return <LetterPad onInput={handleInput} />;
      case 'symbols':
        return <SymbolPad onInput={handleInput} />;
      default:
        return <NumberPad onInput={handleInput} />;
    }
  };

  return (
    <div className={`fixed bottom-0 left-0 right-0 bg-white border-t border-gray-300 shadow-xl z-40 transform transition-transform duration-300 ease-in-out ${
      visible ? 'translate-y-0' : 'translate-y-full'
    } max-h-[40vh] min-h-[220px]`}>
      
      {/* Tabs */}
      <div className="flex border-b border-gray-200 bg-gray-50 h-10">
        {KEYBOARD_TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as KeyboardTab)}
            className={`flex-1 py-2 px-3 text-xs font-medium transition-colors duration-200 ${
              activeTab === tab.id
                ? 'bg-white text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
            }`}
          >
            {tab.icon}
          </button>
        ))}
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="px-3 py-2 text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors duration-200"
        >
          <ChevronDown className="w-3 h-3" />
        </button>
      </div>

      {/* Keyboard content */}
      <div className="flex-1 overflow-hidden p-3">
        <div className="flex items-center justify-center gap-4">
          <div className="w-full max-w-md">
            {renderKeyboardContent()}
          </div>
          
          {/* Control buttons - más cerca del teclado */}
          <div className="flex flex-col gap-2">
            <button
              onClick={() => handleInput('backspace')}
              className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 border border-red-400 rounded-lg text-white font-bold hover:from-red-600 hover:to-red-700 active:from-red-700 active:to-red-800 shadow-md hover:shadow-lg transform hover:scale-105 active:scale-95 transition-all duration-200"
              title="Borrar último carácter"
            >
              <span className="text-base">⌫</span>
            </button>
            <button
              onClick={() => handleInput('clear')}
              className="w-12 h-12 bg-gradient-to-br from-gray-500 to-gray-600 border border-gray-400 rounded-lg text-white font-bold hover:from-gray-600 hover:to-gray-700 active:from-gray-700 active:to-gray-800 shadow-md hover:shadow-lg transform hover:scale-105 active:scale-95 transition-all duration-200"
              title="Limpiar todo"
            >
              <span className="text-base font-bold">C</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
