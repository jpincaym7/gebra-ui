'use client';
import React from 'react';

interface KeyboardButtonProps {
  onClick: () => void;
  className?: string;
  children: React.ReactNode;
  title?: string;
}

export const KeyboardButton: React.FC<KeyboardButtonProps> = ({
  onClick,
  className = '',
  children,
  title
}) => {
  return (
    <button
      onClick={onClick}
      className={`h-10 px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white font-semibold hover:bg-gray-700 hover:border-gray-500 active:bg-gray-600 shadow-sm hover:shadow-md transform hover:scale-102 active:scale-98 transition-all duration-150 text-sm ${className}`}
      title={title}
    >
      {children}
    </button>
  );
};

interface NumberPadProps {
  onInput: (value: string) => void;
}

export const NumberPad: React.FC<NumberPadProps> = ({ onInput }) => {
  return (
    <div className="grid grid-cols-4 gap-2 w-full max-w-xs mx-auto">
      {/* Primera fila */}
      <KeyboardButton onClick={() => onInput('7')}>7</KeyboardButton>
      <KeyboardButton onClick={() => onInput('8')}>8</KeyboardButton>
      <KeyboardButton onClick={() => onInput('9')}>9</KeyboardButton>
      <KeyboardButton 
        onClick={() => onInput('/')} 
        className="bg-blue-700 border-blue-600 text-white hover:bg-blue-600 hover:border-blue-500 active:bg-blue-500"
      >
        ÷
      </KeyboardButton>
      
      {/* Segunda fila */}
      <KeyboardButton onClick={() => onInput('4')}>4</KeyboardButton>
      <KeyboardButton onClick={() => onInput('5')}>5</KeyboardButton>
      <KeyboardButton onClick={() => onInput('6')}>6</KeyboardButton>
      <KeyboardButton 
        onClick={() => onInput('*')} 
        className="bg-blue-700 border-blue-600 text-white hover:bg-blue-600 hover:border-blue-500 active:bg-blue-500"
      >
        ×
      </KeyboardButton>
      
      {/* Tercera fila */}
      <KeyboardButton onClick={() => onInput('1')}>1</KeyboardButton>
      <KeyboardButton onClick={() => onInput('2')}>2</KeyboardButton>
      <KeyboardButton onClick={() => onInput('3')}>3</KeyboardButton>
      <KeyboardButton 
        onClick={() => onInput('-')} 
        className="bg-blue-700 border-blue-600 text-white hover:bg-blue-600 hover:border-blue-500 active:bg-blue-500"
      >
        −
      </KeyboardButton>
      
      {/* Cuarta fila */}
      <KeyboardButton onClick={() => onInput('0')} className="col-span-2">0</KeyboardButton>
      <KeyboardButton onClick={() => onInput('.')}>.</KeyboardButton>
      <KeyboardButton 
        onClick={() => onInput('+')} 
        className="bg-blue-700 border-blue-600 text-white hover:bg-blue-600 hover:border-blue-500 active:bg-blue-500"
      >
        +
      </KeyboardButton>
    </div>
  );
};
