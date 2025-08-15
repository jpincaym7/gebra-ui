'use client';
import React, { useState, useEffect, useRef } from 'react';
import { GEOMETRY_TOOLS } from './constants';
import { GeometryToolId } from './types';
import { Tooltip } from './Tooltip';

interface GeometryToolbarProps {
  selectedTool: GeometryToolId;
  onToolSelect: (tool: GeometryToolId) => void;
  currentStep?: string; // Para mostrar instrucciones del paso actual
}

export const GeometryToolbar: React.FC<GeometryToolbarProps> = ({
  selectedTool,
  onToolSelect,
  currentStep
}) => {
  const [showInstructions, setShowInstructions] = useState(false);
  const [showToolsMenu, setShowToolsMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const selectedToolData = GEOMETRY_TOOLS.find(tool => tool.id === selectedTool);

  // Cerrar menú al hacer clic fuera
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowToolsMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="bg-gradient-to-r from-slate-50 to-gray-100 border-b border-gray-300 shadow-sm relative z-[100]">
      {/* Header compacto */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-gray-200 bg-white/80 backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
            <h3 className="text-xs font-bold text-gray-700 tracking-wide">GEOMETRÍA</h3>
          </div>
          
          <div className="flex items-center gap-2">
            {currentStep && (
              <div className="text-xs text-blue-700 bg-blue-100 px-2 py-1 rounded-full font-semibold border border-blue-200">
                {currentStep}
              </div>
            )}

            {/* Menú de herramientas para PC */}
            <div className="hidden md:block relative" ref={menuRef}>
              <button
                onClick={() => setShowToolsMenu(!showToolsMenu)}
                className={`flex items-center gap-2 text-xs transition-all duration-200 px-3 py-1.5 rounded-lg border ${
                  showToolsMenu 
                    ? 'text-purple-700 bg-purple-100 border-purple-300 shadow-lg' 
                    : 'text-gray-600 hover:text-purple-600 hover:bg-purple-50 border-gray-200 hover:border-purple-300'
                }`}
                title="Seleccionar herramienta"
              >
                {selectedToolData && (
                  <>
                    <selectedToolData.icon className="w-4 h-4" />
                    <span className="font-medium">{selectedToolData.label}</span>
                  </>
                )}
                <span className={`transition-transform duration-200 ${showToolsMenu ? 'rotate-180' : ''}`}>▼</span>
              </button>

              {/* Dropdown menu minimalista */}
              {showToolsMenu && (
                <div className="absolute top-full -right-8 mt-1 w-80 bg-white rounded-lg shadow-lg border border-gray-200 z-[9999] overflow-hidden">
                  <div className="p-4">
                    <div className="grid grid-cols-3 gap-4 max-h-72 overflow-y-auto">
                      {GEOMETRY_TOOLS.map(tool => {
                        const Icon = tool.icon;
                        const isSelected = selectedTool === tool.id;
                        
                        return (
                          <Tooltip key={tool.id} content={tool.tooltip}>
                            <button
                              onClick={() => {
                                onToolSelect(tool.id);
                                setShowToolsMenu(false);
                              }}
                              className={`
                                flex flex-col items-center justify-center p-4 rounded-md transition-colors min-h-[70px]
                                ${isSelected 
                                  ? 'bg-purple-100 text-purple-700' 
                                  : 'text-gray-600 hover:bg-gray-100'
                                }
                              `}
                            >
                              <Icon className={`w-6 h-6 mb-2 ${
                                isSelected ? 'text-purple-700' : 'text-gray-500'
                              }`} />
                              <span className={`text-xs text-center leading-tight ${
                                isSelected ? 'text-purple-700 font-medium' : 'text-gray-600'
                              }`}>
                                {tool.label.split(' ')[0]}
                              </span>
                            </button>
                          </Tooltip>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => setShowInstructions(!showInstructions)}
              className="text-xs text-gray-500 hover:text-purple-600 transition-colors p-1 rounded-full hover:bg-purple-50"
              title="Mostrar/Ocultar instrucciones"
            >
              ❓
            </button>
          </div>
        </div>

      {/* Herramientas - Scroll horizontal solo en móviles */}
      <div className="px-3 py-2 md:hidden">
        <div className="flex gap-3 overflow-x-auto scrollbar-thin scrollbar-thumb-purple-300 scrollbar-track-gray-100 pb-2">
          {GEOMETRY_TOOLS.map(tool => {
            const Icon = tool.icon;
            const isSelected = selectedTool === tool.id;
            
            return (
              <Tooltip key={tool.id} content={`${tool.label}: ${tool.tooltip}`}>
                <button
                  onClick={() => onToolSelect(tool.id)}
                  className={`
                    group relative flex flex-col items-center justify-center min-w-[70px] p-3 rounded-xl transition-all duration-300 hover:scale-105 active:scale-95 flex-shrink-0
                    ${isSelected 
                      ? 'bg-gradient-to-br from-purple-500 to-purple-600 text-white shadow-lg shadow-purple-500/25 border-2 border-purple-400 ring-2 ring-purple-300 ring-opacity-50' 
                      : 'bg-white text-gray-600 hover:bg-gradient-to-br hover:from-purple-50 hover:to-blue-50 hover:text-purple-700 border border-gray-200 hover:border-purple-300 hover:shadow-md'
                    }
                  `}
                >
                  <Icon className={`w-5 h-5 mb-1 transition-all duration-200 ${
                    isSelected 
                      ? 'text-white drop-shadow-sm' 
                      : 'text-gray-500 group-hover:text-purple-600'
                  }`} />
                  <span className={`text-xs font-medium text-center leading-tight transition-all duration-200 ${
                    isSelected 
                      ? 'text-white/90' 
                      : 'text-gray-600 group-hover:text-purple-700'
                  }`}>
                    {tool.label.split(' ')[0]}
                  </span>
                  
                  {/* Indicador de selección */}
                  {isSelected && (
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full border-2 border-white shadow-sm animate-bounce"></div>
                  )}
                </button>
              </Tooltip>
            );
          })}
        </div>
        
        {/* Indicador de scroll solo en móviles */}
        <div className="flex justify-center mt-1">
          <div className="text-xs text-gray-400 font-medium">
            ← Desliza para ver más herramientas →
          </div>
        </div>
      </div>

      {/* Instrucciones colapsables */}
      {showInstructions && (
        <div className="mx-3 mb-2 p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200 shadow-inner">
          <div className="text-xs text-gray-700 font-medium leading-relaxed">
            {getInstructions(selectedTool)}
          </div>
        </div>
      )}
    </div>
  );
};

function getInstructions(tool: GeometryToolId): string {
  const instructions: Record<GeometryToolId, string> = {
    'select': '🔍 Selecciona y mueve objetos',
    'point': '📍 Clic para crear punto',
    'line': '📏 Clic en 2 puntos para recta',
    'segment': '📐 Clic en 2 puntos para segmento',
    'ray': '➡️ Origen + dirección = rayo',
    'perpendicular': '⊥ Recta + punto = perpendicular',
    'parallel': '∥ Recta + punto = paralela',
    'circle-center-point': '⭕ Centro + punto = círculo',
    'circle-center-radius': '⭕ Centro + radio = círculo',
    'angle': '∠ 3 puntos = ángulo',
    'distance': '📏 2 puntos = distancia',
    'midpoint': '🎯 2 puntos = punto medio'
  };
  
  return instructions[tool] || '🛠️ Selecciona una herramienta';
}
