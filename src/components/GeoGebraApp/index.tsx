'use client';
import React, { useEffect } from 'react';
import { Keyboard } from 'lucide-react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { PlotArea } from './PlotArea';
import { IntegratedKeyboardPanel } from './IntegratedKeyboardPanel';
import { useGeoGebraState } from './useGeoGebraState';
import { useGeometry } from './useGeometry';

const EnhancedGraphingCalculator: React.FC = () => {
  // Estado local para el sidebar móvil
  const [showMobileSidebar, setShowMobileSidebar] = React.useState(false);

  const {
    // State
    functions,
    selectedFunction,
    showGrid,
    showKeyboard,
    zoom,
    selectedTool,
    showTooltips,
    
    // Setters
    setSelectedFunction,
    setShowGrid,
    setShowKeyboard,
    setZoom,
    setShowTooltips,
    
    // Handlers
    addFunction,
    updateFunction,
    removeFunction,
    handleToolClick,
    handleKeyboardInput
  } = useGeoGebraState();

  // Geometry state
  const {
    geometricObjects,
    selectedGeometryTool,
    selectedObject,
    handlePlotClick,
    updateGeometricObject,
    removeGeometricObject,
    setGeometryTool,
    setSelectedObject,
    getCurrentMessage
  } = useGeometry();

  // Atajos de teclado estilo GeoGebra
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Solo procesar si no estamos en un input o textarea
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
        return;
      }

      // Cerrar sidebar móvil con Escape
      if (event.key === 'Escape' && showMobileSidebar) {
        event.preventDefault();
        setShowMobileSidebar(false);
        return;
      }

      switch (event.key) {
        case '+':
        case '=':
          event.preventDefault();
          handleToolClick('zoomIn');
          break;
        case '-':
          event.preventDefault();
          handleToolClick('zoomOut');
          break;
        case '0':
          if (event.ctrlKey) {
            event.preventDefault();
            handleToolClick('home');
          }
          break;
        case 'g':
        case 'G':
          event.preventDefault();
          setShowGrid(!showGrid);
          break;
        case 'm':
        case 'M':
          event.preventDefault();
          handleToolClick('pan');
          break;
        case 'z':
        case 'Z':
          if (!event.ctrlKey) {
            event.preventDefault();
            handleToolClick('zoom');
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleToolClick, showGrid, setShowGrid, showMobileSidebar]);

  return (
    <div className="w-full h-screen flex flex-col bg-gradient-to-br from-slate-50 via-white to-blue-50/30 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(59,130,246,0.15)_1px,transparent_0)] bg-[length:24px_24px] pointer-events-none"></div>
      
      {/* Header con glassmorphism */}
      <div className="relative z-10 backdrop-blur-xl bg-white/80 border-b border-white/20 shadow-lg shadow-black/5">
        <Header
          selectedTool={selectedTool}
          showGrid={showGrid}
          showTooltips={showTooltips}
          onToolClick={handleToolClick}
          onToggleGrid={() => setShowGrid(!showGrid)}
          onToggleTooltips={() => setShowTooltips(!showTooltips)}
        />
      </div>

      {/* Container principal responsive */}
      <div className="flex flex-1 min-h-0 relative">
        {/* Sidebar Desktop - visible solo en escritorio, con z-index ajustado */}
        <div className={`hidden lg:block relative transition-all duration-300 ${
          showKeyboard ? 'z-10' : 'z-20'
        }`}>
          <div className="h-full backdrop-blur-xl bg-white/90 border-r border-white/30 shadow-xl shadow-black/5">
            <Sidebar
              functions={functions}
              selectedFunction={selectedFunction}
              onFunctionSelect={(id) => {
                setSelectedFunction(id);
              }}
              onFunctionUpdate={updateFunction}
              onFunctionRemove={removeFunction}
              onFunctionAdd={addFunction}
              
              geometricObjects={geometricObjects}
              selectedGeometryTool={selectedGeometryTool}
              selectedObject={selectedObject}
              currentStep={getCurrentMessage()}
              onGeometryToolSelect={setGeometryTool}
              onObjectSelect={setSelectedObject}
              onObjectUpdate={updateGeometricObject}
              onObjectRemove={removeGeometricObject}
              onObjectAdd={() => {
                // Función placeholder para agregar objetos manualmente
                console.log('Add geometric object');
              }}
            />
          </div>
        </div>

        {/* Sidebar Móvil - overlay modal */}
        <div className={`lg:hidden fixed inset-0 z-50 transition-all duration-300 ${
          showMobileSidebar 
            ? 'opacity-100 pointer-events-auto' 
            : 'opacity-0 pointer-events-none'
        }`}>
          {/* Overlay de fondo */}
          <div 
            className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
              showMobileSidebar ? 'opacity-100' : 'opacity-0'
            }`}
            onClick={() => setShowMobileSidebar(false)}
          />
          
          {/* Sidebar content */}
          <div className={`absolute left-0 top-0 h-full w-80 max-w-[85vw] transform transition-transform duration-300 ease-out ${
            showMobileSidebar ? 'translate-x-0' : '-translate-x-full'
          }`}>
            <div className="h-full backdrop-blur-xl bg-white/95 border-r border-white/30 shadow-2xl shadow-black/20">
              {/* Header del sidebar móvil */}
              <div className="flex items-center justify-between p-4 border-b border-gray-200/50 backdrop-blur-xl bg-white/90">
                <h2 className="text-lg font-semibold text-gray-800">Panel de Control</h2>
                <button
                  onClick={() => setShowMobileSidebar(false)}
                  className="p-2 rounded-lg hover:bg-gray-100/50 transition-colors duration-200 group"
                >
                  <svg className="w-5 h-5 text-gray-600 group-hover:text-gray-800 transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              {/* Contenido del sidebar */}
              <div className="h-full overflow-y-auto">
                <Sidebar
                  functions={functions}
                  selectedFunction={selectedFunction}
                  onFunctionSelect={(id) => {
                    setSelectedFunction(id);
                    // Opcional: cerrar sidebar después de seleccionar
                    // setShowMobileSidebar(false);
                  }}
                  onFunctionUpdate={updateFunction}
                  onFunctionRemove={removeFunction}
                  onFunctionAdd={addFunction}
                  
                  geometricObjects={geometricObjects}
                  selectedGeometryTool={selectedGeometryTool}
                  selectedObject={selectedObject}
                  currentStep={getCurrentMessage()}
                  onGeometryToolSelect={setGeometryTool}
                  onObjectSelect={setSelectedObject}
                  onObjectUpdate={updateGeometricObject}
                  onObjectRemove={removeGeometricObject}
                  onObjectAdd={() => {
                    // Función placeholder para agregar objetos manualmente
                    console.log('Add geometric object');
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Área principal del gráfico con diseño mejorado */}
        <div className="relative flex-1 min-w-0 bg-gradient-to-br from-white via-slate-50/50 to-blue-50/30">
          {/* PlotArea con glassmorphism sutil */}
          <div className="h-full backdrop-blur-sm bg-white/60 border border-white/20 rounded-tl-2xl lg:rounded-none shadow-inner shadow-black/5">
            <PlotArea
              functions={functions}
              geometricObjects={geometricObjects}
              zoom={zoom}
              showGrid={showGrid}
              selectedTool={selectedTool}
              onZoomChange={setZoom}
              onPlotClick={handlePlotClick}
            />
          </div>
          
          {/* Floating Keyboard Button mejorado - responsive con z-index ajustado */}
          <button
            onClick={() => setShowKeyboard(!showKeyboard)}
            className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 p-3 sm:p-4 rounded-2xl shadow-2xl transition-all duration-500 z-40 group backdrop-blur-xl border ${
              showKeyboard 
                ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 shadow-blue-500/30 border-blue-400/30 scale-105' 
                : 'bg-white/90 text-gray-700 hover:bg-white hover:text-blue-600 border-white/40 hover:shadow-blue-500/20 hover:border-blue-200/50'
            }`}
            title={showKeyboard ? 'Ocultar Teclado Virtual' : 'Mostrar Teclado Virtual'}
          >
            <Keyboard className={`w-5 h-5 sm:w-6 sm:h-6 transition-all duration-300 ${
              showKeyboard ? 'scale-110 rotate-3' : 'group-hover:scale-110 group-hover:-rotate-3'
            }`} />
            
            {/* Indicador de estado */}
            <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full transition-all duration-300 ${
              showKeyboard 
                ? 'bg-green-400 shadow-lg shadow-green-400/50 scale-100' 
                : 'bg-transparent scale-0'
            }`}></div>
          </button>

          {/* Mobile Sidebar Toggle - Solo visible en móvil */}
          <button
            onClick={() => setShowMobileSidebar(true)}
            className="lg:hidden fixed top-20 left-4 p-3 rounded-xl backdrop-blur-xl bg-white/90 border border-white/40 shadow-xl shadow-black/10 z-40 group hover:bg-white transition-all duration-300"
            title="Abrir panel lateral"
          >
            <div className="w-5 h-5 flex flex-col justify-center space-y-1 group-hover:space-y-1.5 transition-all duration-200">
              <div className="w-full h-0.5 bg-gray-600 rounded-full group-hover:bg-blue-600 transition-colors duration-200"></div>
              <div className="w-3/4 h-0.5 bg-gray-600 rounded-full group-hover:bg-blue-600 transition-colors duration-200"></div>
              <div className="w-full h-0.5 bg-gray-600 rounded-full group-hover:bg-blue-600 transition-colors duration-200"></div>
            </div>
          </button>
        </div>
      </div>

      {/* Virtual keyboard con animación mejorada y z-index prioritario */}
      <div className={`transform transition-all duration-500 ease-out z-30 ${
        showKeyboard 
          ? 'translate-y-0 opacity-100' 
          : 'translate-y-full opacity-0 pointer-events-none'
      }`}>
        <div className="backdrop-blur-xl bg-white/95 border-t border-white/30 shadow-2xl shadow-black/10">
          <IntegratedKeyboardPanel
            visible={showKeyboard}
            onClose={() => setShowKeyboard(false)}
            onInput={handleKeyboardInput}
          />
        </div>
      </div>

      {/* Estilos CSS modernos y mejorados */}
      <style jsx>{`
        /* Slider moderno con glassmorphism */
        .slider {
          background: linear-gradient(90deg, rgba(148, 163, 184, 0.3) 0%, rgba(203, 213, 225, 0.5) 100%);
          border-radius: 12px;
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .slider:hover {
          background: linear-gradient(90deg, rgba(59, 130, 246, 0.2) 0%, rgba(99, 102, 241, 0.3) 100%);
          box-shadow: 0 8px 32px rgba(59, 130, 246, 0.15);
        }
        
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 22px;
          width: 22px;
          border-radius: 50%;
          background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
          border: 3px solid rgba(255, 255, 255, 0.9);
          box-shadow: 
            0 4px 12px rgba(59, 130, 246, 0.4),
            0 2px 6px rgba(0, 0, 0, 0.1),
            inset 0 1px 0 rgba(255, 255, 255, 0.2);
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
        }
        
        .slider::-webkit-slider-thumb:hover {
          transform: scale(1.15);
          background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%);
          box-shadow: 
            0 6px 20px rgba(59, 130, 246, 0.5),
            0 4px 12px rgba(0, 0, 0, 0.15),
            inset 0 1px 0 rgba(255, 255, 255, 0.3);
        }
        
        .slider::-webkit-slider-thumb:active {
          transform: scale(1.05);
          box-shadow: 
            0 2px 8px rgba(59, 130, 246, 0.6),
            0 1px 4px rgba(0, 0, 0, 0.2),
            inset 0 1px 0 rgba(255, 255, 255, 0.4);
        }
        
        .slider::-moz-range-thumb {
          height: 22px;
          width: 22px;
          border-radius: 50%;
          background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
          border: 3px solid rgba(255, 255, 255, 0.9);
          box-shadow: 
            0 4px 12px rgba(59, 130, 246, 0.4),
            0 2px 6px rgba(0, 0, 0, 0.1);
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .slider::-moz-range-thumb:hover {
          transform: scale(1.15);
          background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%);
          box-shadow: 
            0 6px 20px rgba(59, 130, 246, 0.5),
            0 4px 12px rgba(0, 0, 0, 0.15);
        }
        
        .slider:focus {
          outline: none;
          box-shadow: 
            0 0 0 3px rgba(59, 130, 246, 0.3),
            0 4px 20px rgba(0, 0, 0, 0.1);
        }
        
        /* Animaciones suaves para elementos interactivos */
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-2px); }
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        /* Efectos de glassmorphism mejorados */
        .glass-effect {
          backdrop-filter: blur(16px) saturate(180%);
          background: linear-gradient(
            135deg,
            rgba(255, 255, 255, 0.25) 0%,
            rgba(255, 255, 255, 0.1) 100%
          );
          border: 1px solid rgba(255, 255, 255, 0.18);
          box-shadow: 
            0 8px 32px rgba(0, 0, 0, 0.1),
            inset 0 1px 0 rgba(255, 255, 255, 0.2);
        }
        
        /* Scrollbar personalizado */
        ::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: rgba(148, 163, 184, 0.1);
          border-radius: 8px;
        }
        
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(135deg, rgba(59, 130, 246, 0.6), rgba(99, 102, 241, 0.6));
          border-radius: 8px;
          border: 2px solid transparent;
          background-clip: content-box;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(135deg, rgba(59, 130, 246, 0.8), rgba(99, 102, 241, 0.8));
        }

        /* Scrollbar mejorado para Sidebar - Solo escritorio */
        @media (min-width: 1024px) {
          .scrollbar-thin {
            scrollbar-width: thin;
          }
          
          .scrollbar-thumb-blue-200::-webkit-scrollbar-thumb {
            background: rgba(191, 219, 254, 0.8);
            border-radius: 6px;
          }
          
          .scrollbar-thumb-blue-300:hover::-webkit-scrollbar-thumb:hover {
            background: rgba(147, 197, 253, 0.9);
          }
          
          .scrollbar-thumb-purple-200::-webkit-scrollbar-thumb {
            background: rgba(221, 214, 254, 0.8);
            border-radius: 6px;
          }
          
          .scrollbar-thumb-purple-300:hover::-webkit-scrollbar-thumb:hover {
            background: rgba(196, 181, 253, 0.9);
          }
          
          .scrollbar-track-gray-100::-webkit-scrollbar-track {
            background: rgba(243, 244, 246, 0.5);
            border-radius: 6px;
          }
          
          /* Estilos adicionales para scroll suave */
          .sidebar-scroll {
            scroll-behavior: smooth;
          }
          
          .sidebar-scroll::-webkit-scrollbar {
            width: 6px;
          }
          
          .sidebar-scroll::-webkit-scrollbar-track {
            background: transparent;
          }
          
          .sidebar-scroll::-webkit-scrollbar-thumb {
            background: rgba(156, 163, 175, 0.4);
            border-radius: 3px;
            transition: all 0.2s ease;
          }
          
          .sidebar-scroll::-webkit-scrollbar-thumb:hover {
            background: rgba(107, 114, 128, 0.6);
          }
          
          /* Mejorar la visibilidad del scroll en el panel de funciones */
          .functions-scroll::-webkit-scrollbar-thumb {
            background: rgba(59, 130, 246, 0.4);
          }
          
          .functions-scroll::-webkit-scrollbar-thumb:hover {
            background: rgba(59, 130, 246, 0.6);
          }
          
          /* Mejorar la visibilidad del scroll en el panel de geometría */
          .geometry-scroll::-webkit-scrollbar-thumb {
            background: rgba(147, 51, 234, 0.4);
          }
          
          .geometry-scroll::-webkit-scrollbar-thumb:hover {
            background: rgba(147, 51, 234, 0.6);
          }
        }
        
        /* Efectos de hover mejorados para botones */
        .btn-hover-effect {
          position: relative;
          overflow: hidden;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .btn-hover-effect::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.2),
            transparent
          );
          transition: left 0.5s ease;
        }
        
        .btn-hover-effect:hover::before {
          left: 100%;
        }
        
        /* Responsive breakpoints personalizados */
        @media (max-width: 640px) {
          .mobile-optimized {
            padding: 0.75rem;
            font-size: 0.875rem;
          }
        }
        
        @media (min-width: 1024px) {
          .desktop-enhanced {
            backdrop-filter: blur(20px);
            border-radius: 16px;
          }
        }
        
        /* Animaciones para el sidebar móvil */
        @keyframes slideInLeft {
          from {
            transform: translateX(-100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        
        @keyframes slideOutLeft {
          from {
            transform: translateX(0);
            opacity: 1;
          }
          to {
            transform: translateX(-100%);
            opacity: 0;
          }
        }
        
        .mobile-sidebar-enter {
          animation: slideInLeft 0.3s ease-out forwards;
        }
        
        .mobile-sidebar-exit {
          animation: slideOutLeft 0.3s ease-in forwards;
        }
        
        /* Mejoras para el overlay del sidebar móvil */
        .mobile-overlay {
          backdrop-filter: blur(8px) saturate(180%);
          background: linear-gradient(
            135deg,
            rgba(0, 0, 0, 0.4) 0%,
            rgba(0, 0, 0, 0.6) 100%
          );
        }
        
        /* Efectos de focus mejorados para accesibilidad */
        .focus-ring:focus {
          outline: 2px solid #3b82f6;
          outline-offset: 2px;
          border-radius: 8px;
        }
        
        /* Optimizaciones para táctil en móviles */
        @media (pointer: coarse) {
          .touch-target {
            min-height: 44px;
            min-width: 44px;
          }
        }
      `}</style>
    </div>
  );
};

export default EnhancedGraphingCalculator;
