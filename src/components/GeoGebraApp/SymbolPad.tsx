'use client';
import React from 'react';
import { KeyboardButton } from './NumberPad';

interface SymbolPadProps {
  onInput: (value: string) => void;
}

export const SymbolPad: React.FC<SymbolPadProps> = ({ onInput }) => {
  return (
    <div className="grid grid-cols-4 gap-2 w-full max-w-xs mx-auto">
      {/* Primera fila - Operadores de comparación */}
      <KeyboardButton 
        onClick={() => onInput('=')}
        className="bg-cyan-700 border-cyan-600 text-white hover:bg-cyan-600 hover:border-cyan-500 active:bg-cyan-500"
      >
        =
      </KeyboardButton>
      <KeyboardButton 
        onClick={() => onInput('<')}
        className="bg-cyan-700 border-cyan-600 text-white hover:bg-cyan-600 hover:border-cyan-500 active:bg-cyan-500"
      >
        &lt;
      </KeyboardButton>
      <KeyboardButton 
        onClick={() => onInput('>')}
        className="bg-cyan-700 border-cyan-600 text-white hover:bg-cyan-600 hover:border-cyan-500 active:bg-cyan-500"
      >
        &gt;
      </KeyboardButton>
      <KeyboardButton 
        onClick={() => onInput('≤')}
        className="bg-cyan-700 border-cyan-600 text-white hover:bg-cyan-600 hover:border-cyan-500 active:bg-cyan-500 text-xs"
      >
        ≤
      </KeyboardButton>
      
      {/* Segunda fila - Símbolos especiales */}
      <KeyboardButton 
        onClick={() => onInput('≥')}
        className="bg-cyan-700 border-cyan-600 text-white hover:bg-cyan-600 hover:border-cyan-500 active:bg-cyan-500 text-xs"
      >
        ≥
      </KeyboardButton>
      <KeyboardButton 
        onClick={() => onInput('≠')}
        className="bg-cyan-700 border-cyan-600 text-white hover:bg-cyan-600 hover:border-cyan-500 active:bg-cyan-500 text-xs"
      >
        ≠
      </KeyboardButton>
      <KeyboardButton onClick={() => onInput(',')}>,</KeyboardButton>
      <KeyboardButton onClick={() => onInput('!')}>!</KeyboardButton>
      
      {/* Tercera fila - Más símbolos */}
      <KeyboardButton onClick={() => onInput('&')}>&amp;</KeyboardButton>
      <KeyboardButton onClick={() => onInput('%')}>%</KeyboardButton>
      <KeyboardButton onClick={() => onInput('_')}>_</KeyboardButton>
      <KeyboardButton 
        onClick={() => onInput('∞')}
        className="bg-purple-700 border-purple-600 text-white hover:bg-purple-600 hover:border-purple-500 active:bg-purple-500 text-xs"
      >
        ∞
      </KeyboardButton>
    </div>
  );
};
