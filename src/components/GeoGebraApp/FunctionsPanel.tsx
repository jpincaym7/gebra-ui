'use client';
import React from 'react';
import Image from 'next/image';
import { Calculator, Eye, EyeOff, Trash2, Plus } from 'lucide-react';
import { FunctionType, FunctionMode, FunctionTemplate } from './types';
import { Tooltip } from './Tooltip';
import { isValidExpression } from './mathUtils';
import { MathEvaluator } from './MathEvaluator';

// Función para formatear expresiones matemáticas con superíndices y subíndices
const formatMathExpression = (expression: string): string => {
  if (!expression) return expression;
  
  let formatted = expression;
  
  // Convertir exponentes simples a superíndices
  // 2^2 -> 2²
  const superscriptMap: { [key: string]: string } = {
    '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
    '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
    '+': '⁺', '-': '⁻', '=': '⁼', '(': '⁽', ')': '⁾'
  };
  
  // Reemplazar exponentes simples como x^2, x^3, etc.
  formatted = formatted.replace(/\^([0-9]+)/g, (match, exp) => {
    return exp.split('').map((char: string) => superscriptMap[char] || char).join('');
  });
  
  // Reemplazar exponentes con paréntesis simples como x^(2)
  formatted = formatted.replace(/\^\(([0-9\+\-\=]+)\)/g, (match, exp) => {
    return exp.split('').map((char: string) => superscriptMap[char] || char).join('');
  });
  
  // Convertir funciones matemáticas comunes
  formatted = formatted.replace(/\bsin\b/g, 'sin');
  formatted = formatted.replace(/\bcos\b/g, 'cos');
  formatted = formatted.replace(/\btan\b/g, 'tan');
  formatted = formatted.replace(/\bln\b/g, 'ln');
  formatted = formatted.replace(/\blog\b/g, 'log');
  formatted = formatted.replace(/\bsqrt\b/g, '√');
  formatted = formatted.replace(/\bpi\b/g, 'π');
  formatted = formatted.replace(/\btheta\b/g, 'θ');
  formatted = formatted.replace(/\balpha\b/g, 'α');
  formatted = formatted.replace(/\bbeta\b/g, 'β');
  formatted = formatted.replace(/\bgamma\b/g, 'γ');
  formatted = formatted.replace(/\bdelta\b/g, 'δ');
  
  return formatted;
};

interface FunctionsPanelProps {
  functions: FunctionType[];
  selectedFunction: number;
  onFunctionSelect: (id: number) => void;
  onFunctionUpdate: (id: number, field: keyof FunctionType, value: string | number | boolean) => void;
  onFunctionRemove: (id: number) => void;
  onFunctionAdd: (template?: FunctionTemplate) => void;
}

const MODE_INFO = {
  cartesian: { 
    label: 'y = f(x)', 
    placeholder: 'Ej: x² + a*x + 1',
    color: '#3b82f6' 
  },
  parametric: { 
    label: 'Paramétrica', 
    placeholder: 'x(t): cos(t), y(t): sin(t)',
    color: '#10b981' 
  },
  polar: { 
    label: 'r = f(θ)', 
    placeholder: 'Ej: 1 + 0.5*cos(5*θ)',
    color: '#f59e0b' 
  },
  implicit: { 
    label: 'F(x,y) = 0', 
    placeholder: 'Ej: x² + y² - 4',
    color: '#ef4444' 
  }
};

export const FunctionsPanel: React.FC<FunctionsPanelProps> = ({
  functions,
  selectedFunction,
  onFunctionSelect,
  onFunctionUpdate,
  onFunctionRemove,
  onFunctionAdd
}) => {
  // Función para detectar automáticamente el tipo de función
  const detectFunctionMode = (expression: string): FunctionMode => {
    const expr = expression.toLowerCase().trim();
    
    // Detectar función polar (contiene theta)
    if (expr.includes('theta') || expr.includes('θ')) {
      return 'polar';
    }
    
    // Detectar función implícita (contiene tanto x como y, y no es de la forma y=)
    if (expr.includes('x') && expr.includes('y') && !expr.startsWith('y=') && !expr.includes('=')) {
      return 'implicit';
    }
    
    // Detectar función paramétrica (contiene t y no contiene x directamente)
    if (expr.includes('t') && !expr.includes('x') && !expr.includes('y')) {
      return 'parametric';
    }
    
    // Por defecto, función cartesiana
    return 'cartesian';
  };

  const handleAddFunction = () => {
    const template: FunctionTemplate = {
      name: `Función ${functions.length + 1}`,
      mode: 'cartesian', // Empezamos siempre en cartesiana, el sistema detectará automáticamente
      expression: '',
      description: 'Nueva función',
      icon: '📊'
    };
    onFunctionAdd(template);
  };

  // Función para manejar cambios en la expresión con detección automática
  const handleExpressionChange = (id: number, expression: string) => {
    const detectedMode = detectFunctionMode(expression);
    onFunctionUpdate(id, 'expression', expression);
    
    // Solo cambiar el modo si detectamos algo diferente y la expresión no está vacía
    if (expression.trim() && detectedMode !== functions.find(f => f.id === id)?.mode) {
      onFunctionUpdate(id, 'mode', detectedMode);
    }
  };

  return (
    <div className="p-4 bg-white">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-blue-50 rounded-lg">
            <Image 
              src="https://www.clipartmax.com/png/small/336-3369986_geometry-outline-by-smashicons-form-icon-geometric-shape-outline-png.png"
              alt="Geometry Outline By Smashicons Form Icon - Geometric Shape Outline"
              width={16}
              height={16}
              className="w-4 h-4"
            />
          </div>
          <div>
            <h3 className="text-base font-semibold text-gray-800">
              Funciones
            </h3>
            <p className="text-xs text-gray-500">
              {functions.length} función{functions.length !== 1 ? 'es' : ''} activa{functions.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>
        <div className="relative">
          <Tooltip content="Agregar nueva función">
            <button 
              onClick={handleAddFunction}
              className="p-2 text-white bg-blue-500 hover:bg-blue-600 rounded-lg shadow-sm hover:shadow-md transition-all duration-200"
            >
              <Plus className="w-4 h-4" />
            </button>
          </Tooltip>
        </div>
      </div>
      
      <div className="space-y-3">
        {functions.length === 0 ? (
          <div className="text-center py-8 bg-gray-50 rounded-lg border border-dashed border-gray-300">
            <div className="mb-3">
              <Image 
                src="/images/funciones.png"
                alt="Functions Icon"
                width={48}
                height={48}
                className="w-12 h-12 mx-auto opacity-40"
              />
            </div>
            <h4 className="text-base font-medium text-gray-600 mb-1">No hay funciones</h4>
            <p className="text-sm text-gray-500">Haz clic en + para agregar una función</p>
          </div>
        ) : (
          functions.map(func => {
            const modeInfo = MODE_INFO[func.mode];
            return (
              <div 
                key={func.id} 
                className={`p-3 rounded-lg border transition-all duration-150 cursor-pointer bg-white hover:shadow-sm ${
                  selectedFunction === func.id 
                    ? 'border-blue-300 bg-blue-50 shadow-sm' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => onFunctionSelect(func.id)}
              >
                <div className="flex items-center gap-2 mb-3">
                  <div 
                    className="w-4 h-4 rounded-full border-2 border-white shadow-sm"
                    style={{ backgroundColor: func.color }}
                  />
                  <span className="text-sm font-medium text-gray-800">
                    {func.label}
                  </span>
                  <span 
                    className="text-xs px-2 py-1 rounded-full text-white font-medium"
                    style={{ backgroundColor: modeInfo.color }}
                  >
                    {modeInfo.label}
                  </span>
                  <div className="flex gap-1 ml-auto">
                    <Tooltip content={func.visible ? "Ocultar función" : "Mostrar función"}>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onFunctionUpdate(func.id, 'visible', !func.visible);
                        }}
                        className={`p-1.5 rounded-md transition-colors duration-150 ${
                          func.visible 
                            ? 'text-green-600 bg-green-100 hover:bg-green-200' 
                            : 'text-gray-400 bg-gray-100 hover:bg-gray-200'
                        }`}
                      >
                        {func.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                      </button>
                    </Tooltip>
                    <Tooltip content="Eliminar función">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onFunctionRemove(func.id);
                        }}
                        className="p-1.5 rounded-md text-red-500 bg-red-100 hover:bg-red-200 transition-colors duration-150"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </Tooltip>
                  </div>
                </div>

                {/* Campos de entrada según el modo */}
                {func.mode === 'cartesian' && (
                  <div className="relative">
                    <label className="text-xs font-medium text-gray-600 block mb-1">Expresión y = f(x)</label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-500 z-10">
                        <Calculator className="w-4 h-4" />
                      </span>
                      <input
                        type="text"
                        value={func.expression}
                        onChange={(e) => handleExpressionChange(func.id, e.target.value)}
                        placeholder={modeInfo.placeholder}
                        className={`w-full pl-10 pr-3 py-2 text-sm border rounded-md bg-white text-gray-900 placeholder-gray-500 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-gray-400 ${
                          func.expression.trim() && !isValidExpression(func.expression, {}) 
                            ? 'border-red-400 focus:ring-red-500 bg-red-50' 
                            : 'border-blue-300'
                        }`}
                        onClick={(e) => e.stopPropagation()}
                        autoComplete="off"
                        style={{ 
                          fontFamily: 'Cambria Math, STIXGeneral, Latin Modern Math, KaTeX_Math, Computer Modern, serif',
                          fontSize: '16px',
                          color: 'transparent'
                        }}
                      />
                      {/* Overlay para mostrar la expresión formateada */}
                      <div 
                        className={`absolute inset-0 pl-10 pr-3 py-2 text-sm pointer-events-none flex items-center ${
                          func.expression ? 'text-gray-900' : 'text-gray-500'
                        }`}
                        style={{ 
                          fontFamily: 'Cambria Math, STIXGeneral, Latin Modern Math, KaTeX_Math, Computer Modern, serif',
                          fontSize: '16px'
                        }}
                      >
                        {func.expression ? formatMathExpression(func.expression) : modeInfo.placeholder}
                      </div>
                    </div>
                    
                    {/* Evaluador matemático en tiempo real */}
                    <MathEvaluator expression={func.expression} />
                    
                    {func.expression.trim() && !isValidExpression(func.expression, {}) && (
                      <div className="text-xs text-red-600 mt-1 font-medium">
                        ⚠️ Expresión inválida
                      </div>
                    )}
                  </div>
                )}

                {func.mode === 'parametric' && (
                  <div className="space-y-3">
                    <label className="text-xs font-medium text-gray-600 block">Ecuaciones paramétricas</label>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs text-gray-600 block mb-1">x(t) =</label>
                        <input
                          type="text"
                          value={func.expression}
                          onChange={(e) => onFunctionUpdate(func.id, 'expression', e.target.value)}
                          placeholder="cos(t)"
                          className="w-full px-3 py-2 text-sm border border-green-300 rounded-md font-mono focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-white hover:border-green-400 transition-colors duration-150"
                          onClick={(e) => e.stopPropagation()}
                          style={{ fontFamily: 'JetBrains Mono, Fira Code, Monaco, Consolas, "Liberation Mono", "Courier New", monospace' }}
                        />
                      </div>
                      <div>
                        <label className="text-xs text-gray-600 block mb-1">y(t) =</label>
                        <input
                          type="text"
                          value={func.expressionY || ''}
                          onChange={(e) => onFunctionUpdate(func.id, 'expressionY', e.target.value)}
                          placeholder="sin(t)"
                          className="w-full px-3 py-2 text-sm border border-green-300 rounded-md font-mono focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-white hover:border-green-400 transition-colors duration-150"
                          onClick={(e) => e.stopPropagation()}
                          style={{ fontFamily: 'JetBrains Mono, Fira Code, Monaco, Consolas, "Liberation Mono", "Courier New", monospace' }}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs text-gray-600 block mb-1">t mínimo</label>
                        <input
                          type="number"
                          value={func.paramMin ?? 0}
                          onChange={(e) => onFunctionUpdate(func.id, 'paramMin', parseFloat(e.target.value))}
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-white hover:border-gray-400 transition-colors duration-150 font-mono"
                          onClick={(e) => e.stopPropagation()}
                          style={{ fontFamily: 'JetBrains Mono, Fira Code, Monaco, Consolas, "Liberation Mono", "Courier New", monospace' }}
                        />
                      </div>
                      <div>
                        <label className="text-xs text-gray-600 block mb-1">t máximo</label>
                        <input
                          type="number"
                          value={func.paramMax ?? 2 * Math.PI}
                          onChange={(e) => onFunctionUpdate(func.id, 'paramMax', parseFloat(e.target.value))}
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-white hover:border-gray-400 transition-colors duration-150 font-mono"
                          onClick={(e) => e.stopPropagation()}
                          style={{ fontFamily: 'JetBrains Mono, Fira Code, Monaco, Consolas, "Liberation Mono", "Courier New", monospace' }}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {func.mode === 'polar' && (
                  <div className="space-y-4">
                    <div className="relative group">
                      <label className="text-sm font-medium text-gray-700 block mb-2">Expresión r = f(θ)</label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-500 z-10">
                          <Calculator className="w-5 h-5" />
                        </span>
                        <input
                          type="text"
                          value={func.expression}
                          onChange={(e) => onFunctionUpdate(func.id, 'expression', e.target.value)}
                          placeholder={modeInfo.placeholder}
                          className="w-full pl-12 pr-4 py-3 text-base border-2 rounded-xl bg-white text-gray-900 placeholder-gray-500 shadow-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-orange-600 focus:border-orange-600 border-orange-300 hover:border-orange-400"
                          onClick={(e) => e.stopPropagation()}
                          autoComplete="off"
                          style={{ 
                            fontFamily: 'Cambria Math, STIXGeneral, Latin Modern Math, KaTeX_Math, Computer Modern, serif',
                            fontSize: '18px',
                            color: 'transparent'
                          }}
                        />
                        {/* Overlay para mostrar la expresión formateada */}
                        <div 
                          className={`absolute inset-0 pl-12 pr-4 py-3 text-base pointer-events-none flex items-center ${
                            func.expression ? 'text-gray-900' : 'text-gray-500'
                          }`}
                          style={{ 
                            fontFamily: 'Cambria Math, STIXGeneral, Latin Modern Math, KaTeX_Math, Computer Modern, serif',
                            fontSize: '18px'
                          }}
                        >
                          {func.expression ? formatMathExpression(func.expression) : modeInfo.placeholder}
                        </div>
                      </div>
                      
                      {/* Evaluador matemático para expresiones polares */}
                      <MathEvaluator expression={func.expression} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-medium text-gray-600 block mb-2">θ mínimo</label>
                        <input
                          type="number"
                          value={func.paramMin ?? 0}
                          onChange={(e) => onFunctionUpdate(func.id, 'paramMin', parseFloat(e.target.value))}
                          className="w-full px-4 py-3 text-sm border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 bg-white shadow-sm hover:border-gray-400 transition-all duration-200 font-mono"
                          onClick={(e) => e.stopPropagation()}
                          style={{ fontFamily: 'JetBrains Mono, Fira Code, Monaco, Consolas, "Liberation Mono", "Courier New", monospace' }}
                        />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-gray-600 block mb-2">θ máximo</label>
                        <input
                          type="number"
                          value={func.paramMax ?? 2 * Math.PI}
                          onChange={(e) => onFunctionUpdate(func.id, 'paramMax', parseFloat(e.target.value))}
                          className="w-full px-4 py-3 text-sm border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 bg-white shadow-sm hover:border-gray-400 transition-all duration-200 font-mono"
                          onClick={(e) => e.stopPropagation()}
                          style={{ fontFamily: 'JetBrains Mono, Fira Code, Monaco, Consolas, "Liberation Mono", "Courier New", monospace' }}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {func.mode === 'implicit' && (
                  <div className="relative">
                    <label className="text-xs font-medium text-gray-600 block mb-1">Expresión F(x,y) = 0</label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-red-500 z-10">
                        <Calculator className="w-4 h-4" />
                      </span>
                      <input
                        type="text"
                        value={func.expression}
                        onChange={(e) => onFunctionUpdate(func.id, 'expression', e.target.value)}
                        placeholder={modeInfo.placeholder}
                        className="w-full pl-10 pr-3 py-2 text-sm border rounded-md bg-white text-gray-900 placeholder-gray-500 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 border-red-300 hover:border-red-400"
                        onClick={(e) => e.stopPropagation()}
                        autoComplete="off"
                        style={{ 
                          fontFamily: 'Cambria Math, STIXGeneral, Latin Modern Math, KaTeX_Math, Computer Modern, serif',
                          fontSize: '16px',
                          color: 'transparent'
                        }}
                      />
                      {/* Overlay para mostrar la expresión formateada */}
                      <div 
                        className={`absolute inset-0 pl-10 pr-3 py-2 text-sm pointer-events-none flex items-center ${
                          func.expression ? 'text-gray-900' : 'text-gray-500'
                        }`}
                        style={{ 
                          fontFamily: 'Cambria Math, STIXGeneral, Latin Modern Math, KaTeX_Math, Computer Modern, serif',
                          fontSize: '16px'
                        }}
                      >
                        {func.expression ? formatMathExpression(func.expression) : modeInfo.placeholder}
                      </div>
                    </div>
                    
                    {/* Evaluador matemático para expresiones implícitas */}
                    <MathEvaluator expression={func.expression} />
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
