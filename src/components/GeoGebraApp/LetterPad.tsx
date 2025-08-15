'use client';
import React from 'react';
import { KeyboardButton } from './NumberPad';

interface LetterPadProps {
  onInput: (value: string) => void;
}

export const LetterPad: React.FC<LetterPadProps> = ({ onInput }) => {
  return (
    <div className="grid grid-cols-4 gap-2 w-full max-w-xs mx-auto">
      {/* Primera fila - Variables principales */}
      <KeyboardButton 
        onClick={() => onInput('x')} 
        className="bg-emerald-700 border-emerald-600 text-white hover:bg-emerald-600 hover:border-emerald-500 active:bg-emerald-500"
      >
        x
      </KeyboardButton>
      <KeyboardButton 
        onClick={() => onInput('y')} 
        className="bg-emerald-700 border-emerald-600 text-white hover:bg-emerald-600 hover:border-emerald-500 active:bg-emerald-500"
      >
        y
      </KeyboardButton>
      <KeyboardButton 
        onClick={() => onInput('z')} 
        className="bg-emerald-700 border-emerald-600 text-white hover:bg-emerald-600 hover:border-emerald-500 active:bg-emerald-500"
      >
        z
      </KeyboardButton>
      <KeyboardButton 
        onClick={() => onInput('t')} 
        className="bg-emerald-700 border-emerald-600 text-white hover:bg-emerald-600 hover:border-emerald-500 active:bg-emerald-500"
      >
        t
      </KeyboardButton>
      
      {/* Segunda fila - Parámetros */}
      <KeyboardButton 
        onClick={() => onInput('a')} 
        className="bg-teal-700 border-teal-600 text-white hover:bg-teal-600 hover:border-teal-500 active:bg-teal-500"
      >
        a
      </KeyboardButton>
      <KeyboardButton 
        onClick={() => onInput('b')} 
        className="bg-teal-700 border-teal-600 text-white hover:bg-teal-600 hover:border-teal-500 active:bg-teal-500"
      >
        b
      </KeyboardButton>
      <KeyboardButton 
        onClick={() => onInput('c')} 
        className="bg-teal-700 border-teal-600 text-white hover:bg-teal-600 hover:border-teal-500 active:bg-teal-500"
      >
        c
      </KeyboardButton>
      <KeyboardButton 
        onClick={() => onInput('d')} 
        className="bg-teal-700 border-teal-600 text-white hover:bg-teal-600 hover:border-teal-500 active:bg-teal-500"
      >
        d
      </KeyboardButton>
      
      {/* Tercera fila - Constantes */}
      <KeyboardButton 
        onClick={() => onInput('pi')} 
        className="bg-orange-700 border-orange-600 text-white hover:bg-orange-600 hover:border-orange-500 active:bg-orange-500"
      >
        π
      </KeyboardButton>
      <KeyboardButton 
        onClick={() => onInput('e')} 
        className="bg-orange-700 border-orange-600 text-white hover:bg-orange-600 hover:border-orange-500 active:bg-orange-500"
      >
        e
      </KeyboardButton>
      <KeyboardButton 
        onClick={() => onInput('θ')} 
        className="bg-orange-700 border-orange-600 text-white hover:bg-orange-600 hover:border-orange-500 active:bg-orange-500"
      >
        θ
      </KeyboardButton>
      <KeyboardButton 
        onClick={() => onInput('φ')} 
        className="bg-orange-700 border-orange-600 text-white hover:bg-orange-600 hover:border-orange-500 active:bg-orange-500"
      >
        φ
      </KeyboardButton>
    </div>
  );
};
