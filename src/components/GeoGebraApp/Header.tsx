'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { Calculator, Grid3x3, Info, ChevronDown, MoreHorizontal } from 'lucide-react';
import { Tooltip } from './Tooltip';
import { TOOLS } from './constants';

interface HeaderProps {
  selectedTool: string;
  showGrid: boolean;
  showTooltips: boolean;
  onToolClick: (toolId: string) => void;
  onToggleGrid: () => void;
  onToggleTooltips: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  selectedTool,
  showGrid,
  showTooltips,
  onToolClick,
  onToggleGrid,
  onToggleTooltips
}) => {
  const [showMobileTools, setShowMobileTools] = useState(false);

  return (
    <div className="bg-white border-b border-gray-200 shadow-sm">
      {/* Header Principal */}
      <div className="p-3 lg:p-4 relative">
        {/* Efecto de brillo sutil en el fondo */}
        <div className="absolute inset-0 bg-blue-50/30 opacity-50"></div>
        
        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Logo con efectos RGB */}
            <div className="relative group">
              <div className="absolute inset-0 bg-blue-500 rounded-lg blur-sm opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
              <div className="relative p-1.5 bg-white rounded-lg shadow-lg border-2 border-blue-100 overflow-hidden">
                <Image 
                  src="/images/matematicas.gif"
                  alt="GebraUI Logo"
                  width={32}
                  height={32}
                  className="w-8 h-8 object-contain rounded-md"
                  unoptimized={true}
                  priority={true}
                />
              </div>
            </div>
            
            {/* Título y descripción mejorados */}
            <div className="flex flex-col">
              {/* Título principal con efectos RGB */}
              <h1 className="text-xl lg:text-2xl font-black relative">
                <span className="absolute inset-0 text-blue-600 opacity-30 blur-sm transform translate-x-0.5 translate-y-0.5">
                  GebraUI
                </span>
                <span className="relative text-purple-700 font-extrabold tracking-wide drop-shadow-lg">
                  Gebra
                </span>
                <span className="relative text-pink-600 font-extrabold tracking-wide drop-shadow-lg">
                  UI
                </span>
              </h1>
              
              {/* Descripción para escritorio */}
              <div className="hidden lg:block">
                <p className="text-xs font-semibold text-blue-700">
                  Herramientas matemáticas profesionales
                </p>
                <div className="flex items-center gap-2 mt-0.5">
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse delay-75"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse delay-150"></div>
                  </div>
                  <span className="text-xs text-gray-600 font-medium">
                    Cálculo • Geometría • Álgebra
                  </span>
                </div>
              </div>
              
              {/* Descripción compacta para tablet */}
              <div className="hidden sm:block lg:hidden">
                <p className="text-xs font-semibold text-blue-700">
                  Matemáticas avanzadas
                </p>
              </div>
              
              {/* Descripción mínima para móvil */}
              <div className="block sm:hidden">
                <div className="flex items-center gap-1 mt-0.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                  <span className="text-xs font-semibold text-blue-700">
                    Pro Math Tools
                  </span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Desktop Toolbar - Solo visible en escritorio */}
          <div className="hidden lg:flex items-center gap-1">
            {/* Herramientas de navegación */}
            {TOOLS.filter(tool => ['pan', 'zoom'].includes(tool.id)).map(tool => {
              const Icon = tool.icon;
              return (
                <Tooltip key={tool.id} content={tool.tooltip}>
                  <button
                    onClick={() => onToolClick(tool.id)}
                    className={`p-2 rounded-lg transition-all duration-200 ${
                      selectedTool === tool.id 
                        ? 'bg-blue-100 text-blue-700 shadow-sm border border-blue-300' 
                        : 'text-gray-600 hover:bg-gray-100 border border-transparent'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </button>
                </Tooltip>
              );
            })}
            
            <div className="h-6 w-px bg-gray-300 mx-1" />
            
            {/* Herramientas de zoom */}
            <div className="flex items-center bg-gray-50 rounded-lg p-1 gap-1">
              {TOOLS.filter(tool => ['zoomIn', 'zoomOut', 'home'].includes(tool.id)).map(tool => {
                const Icon = tool.icon;
                return (
                  <Tooltip key={tool.id} content={tool.tooltip}>
                    <button
                      onClick={() => onToolClick(tool.id)}
                      className="p-1.5 rounded-md transition-all duration-200 text-gray-700 hover:bg-white hover:shadow-sm hover:text-blue-600"
                    >
                      <Icon className="w-4 h-4" />
                    </button>
                  </Tooltip>
                );
              })}
            </div>
            
            <div className="h-6 w-px bg-gray-300 mx-1" />
            
            {/* Herramientas de configuración */}
            {TOOLS.filter(tool => ['settings'].includes(tool.id)).map(tool => {
              const Icon = tool.icon;
              return (
                <Tooltip key={tool.id} content={tool.tooltip}>
                  <button
                    onClick={() => onToolClick(tool.id)}
                    className="p-2 rounded-lg transition-all duration-200 text-gray-600 hover:bg-gray-100"
                  >
                    <Icon className="w-5 h-5" />
                  </button>
                </Tooltip>
              );
            })}
            
            <div className="h-6 w-px bg-gray-300 mx-2" />
            
            <Tooltip content="Mostrar/ocultar cuadrícula">
              <button 
                onClick={onToggleGrid}
                className={`p-2 rounded-lg transition-all duration-200 ${
                  showGrid ? 'bg-green-100 text-green-700' : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Grid3x3 className="w-5 h-5" />
              </button>
            </Tooltip>
            
            <Tooltip content="Mostrar/ocultar tooltips">
              <button 
                onClick={onToggleTooltips}
                className={`p-2 rounded-lg transition-all duration-200 ${
                  showTooltips ? 'bg-purple-100 text-purple-700' : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Info className="w-5 h-5" />
              </button>
            </Tooltip>
          </div>

          {/* Mobile Tools Toggle - Solo visible en móvil/tablet */}
          <div className="lg:hidden flex items-center gap-2">
            {/* Herramientas esenciales siempre visibles */}
            <button 
              onClick={onToggleGrid}
              className={`p-2 rounded-xl transition-all duration-300 ${
                showGrid 
                  ? 'bg-green-500 text-white shadow-lg shadow-green-500/25' 
                  : 'bg-white/80 text-gray-600 hover:bg-white hover:text-green-600 border border-gray-200 hover:border-green-200'
              }`}
              title="Grid"
            >
              <Grid3x3 className="w-4 h-4" />
            </button>

            {/* Botón de herramientas expandible */}
            <button
              onClick={() => setShowMobileTools(!showMobileTools)}
              className={`p-2 rounded-xl transition-all duration-300 backdrop-blur-xl border ${
                showMobileTools
                  ? 'bg-blue-500 text-white border-blue-400/30 shadow-lg shadow-blue-500/25'
                  : 'bg-white/80 text-gray-600 hover:bg-white hover:text-blue-600 border-gray-200 hover:border-blue-200'
              }`}
              title="Herramientas"
            >
              <MoreHorizontal className={`w-4 h-4 transition-transform duration-300 ${
                showMobileTools ? 'rotate-90' : ''
              }`} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Tools Panel - Diseño especial para móvil */}
      <div className={`lg:hidden transition-all duration-500 ease-out overflow-hidden ${
        showMobileTools ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="px-4 pb-4 bg-slate-50 border-t border-gray-100">
          {/* Sección de Navegación */}
          <div className="mb-4">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 px-1">
              Navegación
            </h3>
            <div className="grid grid-cols-4 gap-2">
              {TOOLS.filter(tool => ['pan', 'zoom', 'zoomIn', 'zoomOut', 'home'].includes(tool.id)).map(tool => {
                const Icon = tool.icon;
                return (
                  <button
                    key={tool.id}
                    onClick={() => {
                      onToolClick(tool.id);
                      if (['zoomIn', 'zoomOut', 'home'].includes(tool.id)) {
                        setShowMobileTools(false);
                      }
                    }}
                    className={`group flex flex-col items-center p-3 rounded-2xl transition-all duration-300 ${
                      selectedTool === tool.id
                        ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30 scale-105'
                        : 'bg-white/80 text-gray-600 hover:bg-white hover:text-blue-600 border border-gray-200/50 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-500/10'
                    }`}
                  >
                    <Icon className={`w-5 h-5 mb-1 transition-transform duration-200 ${
                      selectedTool === tool.id ? 'scale-110' : 'group-hover:scale-110'
                    }`} />
                    <span className="text-xs font-medium">{tool.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sección de Configuración */}
          <div>
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 px-1">
              Configuración
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {/* Settings */}
              {TOOLS.filter(tool => ['settings'].includes(tool.id)).map(tool => {
                const Icon = tool.icon;
                return (
                  <button
                    key={tool.id}
                    onClick={() => {
                      onToolClick(tool.id);
                      setShowMobileTools(false);
                    }}
                    className="group flex flex-col items-center p-3 rounded-2xl transition-all duration-300 bg-white/80 text-gray-600 hover:bg-white hover:text-purple-600 border border-gray-200/50 hover:border-purple-200 hover:shadow-lg hover:shadow-purple-500/10"
                  >
                    <Icon className="w-5 h-5 mb-1 transition-transform duration-200 group-hover:scale-110" />
                    <span className="text-xs font-medium">{tool.label}</span>
                  </button>
                );
              })}

              {/* Tooltips Toggle */}
              <button
                onClick={() => {
                  onToggleTooltips();
                  setShowMobileTools(false);
                }}
                className={`group flex flex-col items-center p-3 rounded-2xl transition-all duration-300 ${
                  showTooltips
                    ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/30'
                    : 'bg-white/80 text-gray-600 hover:bg-white hover:text-purple-600 border border-gray-200/50 hover:border-purple-200 hover:shadow-lg hover:shadow-purple-500/10'
                }`}
              >
                <Info className={`w-5 h-5 mb-1 transition-transform duration-200 ${
                  showTooltips ? 'scale-110' : 'group-hover:scale-110'
                }`} />
                <span className="text-xs font-medium">Tips</span>
              </button>

              {/* Cerrar Panel */}
              <button
                onClick={() => setShowMobileTools(false)}
                className="group flex flex-col items-center p-3 rounded-2xl transition-all duration-300 bg-gray-100/80 text-gray-500 hover:bg-gray-200 hover:text-gray-700 border border-gray-200/50"
              >
                <ChevronDown className="w-5 h-5 mb-1 transition-transform duration-200 group-hover:scale-110" />
                <span className="text-xs font-medium">Cerrar</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
