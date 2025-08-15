'use client';
import React from 'react';
import { KeyboardButton } from './NumberPad';

interface FunctionPadProps {
  onInput: (value: string) => void;
}

export const FunctionPad: React.FC<FunctionPadProps> = ({ onInput }) => {
  return (
    <div className="grid grid-cols-4 gap-2 w-full max-w-xs mx-auto">
      {/* Primera fila - Funciones trigonométricas */}
      <KeyboardButton 
        onClick={() => onInput('sin(')} 
        className="bg-purple-700 border-purple-600 text-white hover:bg-purple-600 hover:border-purple-500 active:bg-purple-500 text-xs"
      >
        sin
      </KeyboardButton>
      <KeyboardButton 
        onClick={() => onInput('cos(')} 
        className="bg-purple-700 border-purple-600 text-white hover:bg-purple-600 hover:border-purple-500 active:bg-purple-500 text-xs"
      >
        cos
      </KeyboardButton>
      <KeyboardButton 
        onClick={() => onInput('tan(')} 
        className="bg-purple-700 border-purple-600 text-white hover:bg-purple-600 hover:border-purple-500 active:bg-purple-500 text-xs"
      >
        tan
      </KeyboardButton>
      <KeyboardButton 
        onClick={() => onInput('ln(')} 
        className="bg-indigo-700 border-indigo-600 text-white hover:bg-indigo-600 hover:border-indigo-500 active:bg-indigo-500 text-xs"
      >
        ln
      </KeyboardButton>
      
      {/* Segunda fila - Funciones de potencia y raíz */}
      <KeyboardButton 
        onClick={() => onInput('sqrt(')} 
        className="bg-indigo-700 border-indigo-600 text-white hover:bg-indigo-600 hover:border-indigo-500 active:bg-indigo-500 text-xs"
      >
        √
      </KeyboardButton>
      <KeyboardButton 
        onClick={() => onInput('^2')} 
        className="bg-indigo-700 border-indigo-600 text-white hover:bg-indigo-600 hover:border-indigo-500 active:bg-indigo-500 text-xs"
      >
        x²
      </KeyboardButton>
      <KeyboardButton 
        onClick={() => onInput('^(')} 
        className="bg-indigo-700 border-indigo-600 text-white hover:bg-indigo-600 hover:border-indigo-500 active:bg-indigo-500 text-xs"
      >
        xⁿ
      </KeyboardButton>
      <KeyboardButton 
        onClick={() => onInput('log(')} 
        className="bg-indigo-700 border-indigo-600 text-white hover:bg-indigo-600 hover:border-indigo-500 active:bg-indigo-500 text-xs"
      >
        log
      </KeyboardButton>
      
      {/* Tercera fila - Funciones especiales */}
      <KeyboardButton 
        onClick={() => onInput('abs(')} 
        className="bg-slate-700 border-slate-600 text-white hover:bg-slate-600 hover:border-slate-500 active:bg-slate-500 text-xs"
      >
        |x|
      </KeyboardButton>
      <KeyboardButton 
        onClick={() => onInput('exp(')} 
        className="bg-slate-700 border-slate-600 text-white hover:bg-slate-600 hover:border-slate-500 active:bg-slate-500 text-xs"
      >
        eˣ
      </KeyboardButton>
      <KeyboardButton onClick={() => onInput('(')}>(</KeyboardButton>
      <KeyboardButton onClick={() => onInput(')')}>)</KeyboardButton>
    </div>
  );
};
