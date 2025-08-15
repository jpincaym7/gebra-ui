'use client';
import React, { useMemo, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { create, all } from 'mathjs';
import { ZoomState, FunctionType, GeometricObject, Point, Line, Circle } from './types';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });
const math = create(all, { number: 'number' });

interface PlotAreaProps {
  functions: FunctionType[];
  geometricObjects: GeometricObject[];
  zoom: ZoomState;
  showGrid: boolean;
  selectedTool: string;
  onZoomChange: (newZoom: ZoomState) => void;
  onPlotClick?: (x: number, y: number) => void;
}

const clampValue = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));

function createLinspace(a: number, b: number, n: number) {
  if (n <= 1) return [a];
  const step = (b - a) / (n - 1);
  return Array.from({ length: n }, (_, i) => a + i * step);
}

function create2DGrid(xMin: number, xMax: number, yMin: number, yMax: number, n: number) {
  const xs = createLinspace(xMin, xMax, n);
  const ys = createLinspace(yMin, yMax, n);
  const X: number[][] = [];
  const Y: number[][] = [];
  for (let j = 0; j < ys.length; j++) {
    X.push(xs);
    Y.push(Array(xs.length).fill(ys[j]));
  }
  return { xs, ys, X, Y };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function safeEvaluate(compiled: { evaluate: (scope: Record<string, number>) => any }, scope: Record<string, number>) {
  try {
    const val = compiled.evaluate(scope);
    if (typeof val !== 'number' || !isFinite(val)) return NaN;
    return val;
  } catch {
    return NaN;
  }
}

export const PlotArea: React.FC<PlotAreaProps> = ({
  functions,
  geometricObjects,
  zoom,
  showGrid,
  selectedTool,
  onZoomChange,
  onPlotClick
}) => {
  const maxSamples = 2000;
  const samples1D = 1000;
  const gridN = 150;

  // Función para crear trazas de objetos geométricos
  const createGeometryTraces = useCallback((objects: GeometricObject[]): Partial<Plotly.PlotData>[] => {
    const traces: Partial<Plotly.PlotData>[] = [];
    
    objects.forEach(obj => {
      if (!obj.visible) return;

      if (obj.type === 'point') {
        const point = obj.data as Point;
        traces.push({
          type: 'scatter',
          mode: 'markers',
          x: [point.x],
          y: [point.y],
          name: obj.label || `Point ${obj.id.slice(-4)}`,
          marker: {
            color: obj.color,
            size: point.size * 2,
            symbol: 'circle'
          },
          hovertemplate: `${obj.label || 'Point'}: (${point.x.toFixed(3)}, ${point.y.toFixed(3)})<extra></extra>`
        });
      }

      if (obj.type === 'line' || obj.type === 'segment' || obj.type === 'ray') {
        const line = obj.data as Line;
        const p1Obj = objects.find(o => o.id === line.point1);
        const p2Obj = objects.find(o => o.id === line.point2);
        
        if (p1Obj && p2Obj && p1Obj.type === 'point' && p2Obj.type === 'point') {
          const p1 = p1Obj.data as Point;
          const p2 = p2Obj.data as Point;
          
          let x: number[], y: number[];
          
          if (obj.type === 'line') {
            // Extender la línea más allá de los puntos
            const dx = p2.x - p1.x;
            const dy = p2.y - p1.y;
            const length = Math.sqrt(dx * dx + dy * dy);
            const extension = Math.max(Math.abs(zoom.x[1] - zoom.x[0]), Math.abs(zoom.y[1] - zoom.y[0])) * 2;
            
            const unitX = dx / length;
            const unitY = dy / length;
            
            x = [p1.x - unitX * extension, p2.x + unitX * extension];
            y = [p1.y - unitY * extension, p2.y + unitY * extension];
          } else if (obj.type === 'segment') {
            x = [p1.x, p2.x];
            y = [p1.y, p2.y];
          } else { // ray
            const dx = p2.x - p1.x;
            const dy = p2.y - p1.y;
            const length = Math.sqrt(dx * dx + dy * dy);
            const extension = Math.max(Math.abs(zoom.x[1] - zoom.x[0]), Math.abs(zoom.y[1] - zoom.y[0])) * 2;
            
            const unitX = dx / length;
            const unitY = dy / length;
            
            x = [p1.x, p2.x + unitX * extension];
            y = [p1.y, p2.y + unitY * extension];
          }
          
          traces.push({
            type: 'scatter',
            mode: 'lines',
            x,
            y,
            name: obj.label || `${obj.type} ${obj.id.slice(-4)}`,
            line: {
              color: obj.color,
              width: line.lineWidth,
              dash: line.style === 'dashed' ? 'dash' : line.style === 'dotted' ? 'dot' : undefined
            },
            hovertemplate: `${obj.label || obj.type}<extra></extra>`
          });
        }
      }

      if (obj.type === 'circle') {
        const circle = obj.data as Circle;
        const centerObj = objects.find(o => o.id === circle.centerPoint);
        
        if (centerObj && centerObj.type === 'point') {
          const center = centerObj.data as Point;
          const radius = circle.radius || 1;
          
          // Crear puntos del círculo
          const numPoints = 100;
          const angles = createLinspace(0, 2 * Math.PI, numPoints);
          const x = angles.map(angle => center.x + radius * Math.cos(angle));
          const y = angles.map(angle => center.y + radius * Math.sin(angle));
          
          traces.push({
            type: 'scatter',
            mode: 'lines',
            x: [...x, x[0]], // Cerrar el círculo
            y: [...y, y[0]],
            name: obj.label || `Circle ${obj.id.slice(-4)}`,
            line: {
              color: obj.color,
              width: circle.lineWidth,
              dash: circle.style === 'dashed' ? 'dash' : circle.style === 'dotted' ? 'dot' : undefined
            },
            fill: circle.filled ? 'tonext' : undefined,
            fillcolor: circle.filled ? `${obj.color}40` : undefined,
            hovertemplate: `${obj.label || 'Circle'}: r = ${radius.toFixed(3)}<extra></extra>`
          });
        }
      }
    });

    return traces;
  }, [zoom]);

  const plotData = useMemo(() => {
    const commonLayout: Partial<Plotly.Layout> = {
      autosize: true,
      margin: { l: 60, r: 40, t: 40, b: 50 }, // Márgenes más pequeños para más espacio de gráfico
      paper_bgcolor: '#ffffff',
      plot_bgcolor: '#ffffff',
      font: { family: 'Inter, system-ui, sans-serif', size: 12, color: '#374151' },
      showlegend: true,
      legend: {
        x: 1.02,
        y: 1,
        bgcolor: 'rgba(255,255,255,0.9)',
        bordercolor: '#e5e7eb',
        borderwidth: 1,
        font: { size: 11 } // Fuente más pequeña para la leyenda
      },
      xaxis: {
        title: { text: 'x', font: { size: 14, color: '#374151' } },
        range: zoom.x,
        showgrid: showGrid,
        gridwidth: 1.5,
        gridcolor: '#d1d5db',
        griddash: 'dot',
        minor: {
          showgrid: true,
          gridcolor: '#e5e7eb',
          gridwidth: 0.8,
          griddash: 'dot'
        },
        zeroline: true,
        zerolinewidth: 2.5,
        zerolinecolor: '#6b7280',
        tickfont: { size: 12, color: '#6b7280' },
        showspikes: true,
        spikecolor: '#6b7280',
        spikethickness: 1
      },
      yaxis: {
        title: { text: 'y', font: { size: 14, color: '#374151' } },
        range: zoom.y,
        showgrid: showGrid,
        gridwidth: 1.5,
        gridcolor: '#d1d5db',
        griddash: 'dot',
        minor: {
          showgrid: true,
          gridcolor: '#e5e7eb',
          gridwidth: 0.8,
          griddash: 'dot'
        },
        zeroline: true,
        zerolinewidth: 2.5,
        zerolinecolor: '#6b7280',
        tickfont: { size: 12, color: '#6b7280' },
        showspikes: true,
        spikecolor: '#6b7280',
        spikethickness: 1
      },
      scene: {
        xaxis: { 
          gridcolor: '#d1d5db',
          gridwidth: 1.5,
          showgrid: true,
          zeroline: true,
          zerolinecolor: '#6b7280',
          zerolinewidth: 2
        },
        yaxis: { 
          gridcolor: '#d1d5db',
          gridwidth: 1.5,
          showgrid: true,
          zeroline: true,
          zerolinecolor: '#6b7280',
          zerolinewidth: 2
        },
        zaxis: { 
          gridcolor: '#d1d5db',
          gridwidth: 1.5,
          showgrid: true,
          zeroline: true,
          zerolinecolor: '#6b7280',
          zerolinewidth: 2
        },
        bgcolor: '#ffffff',
      },
      hovermode: 'closest',
      dragmode: selectedTool === 'pan' ? 'pan' : selectedTool === 'zoom' ? 'zoom' : 'select'
    };

    const config: Partial<Plotly.Config> = {
      responsive: true,
      displaylogo: false,
      displayModeBar: false, // Deshabilitamos la barra de herramientas de Plotly
      scrollZoom: true, // Habilitar zoom con rueda del mouse como GeoGebra
      doubleClick: 'reset+autosize',
      showTips: true
    };

    let data: Partial<Plotly.PlotData>[] = [];
    const layout: Partial<Plotly.Layout> = { ...commonLayout };

    // Crear scope básico con constantes matemáticas
    const paramScope = {
      pi: Math.PI,
      e: Math.E
    };

    // Procesar cada función según su modo
    const visibleFunctions = functions.filter(func => func.visible && func.expression.trim());
    
    const functionTraces = visibleFunctions.map(func => {
      if (func.mode === 'cartesian') {
        // Función cartesiana y = f(x)
        const n = clampValue(Math.floor(samples1D), 10, maxSamples);
        const xs = createLinspace(zoom.x[0], zoom.x[1], n);
        
        try {
          const compiled = math.compile(func.expression);
          const ys = xs.map((x) => safeEvaluate(compiled, { ...paramScope, x }));
          const filtered = xs.map((x, i) => ({ x, y: ys[i] })).filter((p) => isFinite(p.y));
          
          return {
            type: 'scatter' as const,
            mode: 'lines' as const,
            x: filtered.map((p) => p.x),
            y: filtered.map((p) => p.y),
            name: func.label,
            line: { color: func.color, width: func.lineWidth },
            connectgaps: false,
            hovertemplate: `${func.label}: (%{x:.3f}, %{y:.3f})<extra></extra>`
          };
        } catch {
          return {
            type: 'scatter' as const,
            mode: 'lines' as const,
            x: [],
            y: [],
            name: func.label,
            line: { color: func.color, width: func.lineWidth },
            connectgaps: false,
            hovertemplate: ''
          };
        }
      }

      if (func.mode === 'parametric') {
        // Función paramétrica x(t), y(t)
        const n = clampValue(Math.floor(samples1D), 50, maxSamples);
        const tMin = func.paramMin ?? 0;
        const tMax = func.paramMax ?? 2 * Math.PI;
        const ts = createLinspace(tMin, tMax, n);
        
        try {
          const cx = math.compile(func.expression);
          const cy = math.compile(func.expressionY || 'sin(t)');
          const pts = ts
            .map((t) => ({
              t,
              x: safeEvaluate(cx, { ...paramScope, t }),
              y: safeEvaluate(cy, { ...paramScope, t }),
            }))
            .filter((p) => isFinite(p.x) && isFinite(p.y));

          return { 
            type: 'scatter' as const, 
            mode: 'lines' as const, 
            x: pts.map((p) => p.x), 
            y: pts.map((p) => p.y), 
            name: func.label,
            line: { color: func.color, width: func.lineWidth },
            connectgaps: false,
            hovertemplate: `${func.label}: (%{x:.3f}, %{y:.3f})<extra></extra>`
          };
        } catch {
          return {
            type: 'scatter' as const,
            mode: 'lines' as const,
            x: [],
            y: [],
            name: func.label,
            line: { color: func.color, width: func.lineWidth },
            connectgaps: false,
            hovertemplate: ''
          };
        }
      }

      if (func.mode === 'polar') {
        // Función polar r = f(θ)
        const n = clampValue(Math.floor(samples1D), 50, maxSamples);
        const thetaMin = func.paramMin ?? 0;
        const thetaMax = func.paramMax ?? 2 * Math.PI;
        const thetas = createLinspace(thetaMin, thetaMax, n);
        
        try {
          const cr = math.compile(func.expression);
          const pts = thetas
            .map((theta) => {
              const r = safeEvaluate(cr, { ...paramScope, theta });
              const x = r * Math.cos(theta);
              const y = r * Math.sin(theta);
              return { x, y };
            })
            .filter((p) => isFinite(p.x) && isFinite(p.y));

          return { 
            type: 'scatter' as const, 
            mode: 'lines' as const, 
            x: pts.map((p) => p.x), 
            y: pts.map((p) => p.y), 
            name: func.label,
            line: { color: func.color, width: func.lineWidth },
            connectgaps: false,
            hovertemplate: `${func.label}: (%{x:.3f}, %{y:.3f})<extra></extra>`
          };
        } catch {
          return {
            type: 'scatter' as const,
            mode: 'lines' as const,
            x: [],
            y: [],
            name: func.label,
            line: { color: func.color, width: func.lineWidth },
            connectgaps: false,
            hovertemplate: ''
          };
        }
      }

      if (func.mode === 'implicit') {
        // Función implícita F(x,y) = 0
        const n = clampValue(Math.floor(gridN), 30, 400);
        const { xs, ys } = create2DGrid(zoom.x[0], zoom.x[1], zoom.y[0], zoom.y[1], n);
        
        try {
          const cf = math.compile(func.expression);
          const Z: number[][] = ys.map((y) =>
            xs.map((x) => {
              const z = safeEvaluate(cf, { ...paramScope, x, y });
              return isFinite(z) ? z : NaN;
            })
          );

          return {
            type: 'contour' as const,
            x: xs,
            y: ys,
            z: Z,
            contours: { start: 0, end: 0, size: 1, coloring: 'lines' as const },
            showscale: false,
            name: func.label,
            line: { color: func.color, width: func.lineWidth },
            hovertemplate: `${func.label}: (%{x:.3f}, %{y:.3f})<extra></extra>`
          };
        } catch {
          return {
            type: 'scatter' as const,
            mode: 'lines' as const,
            x: [],
            y: [],
            name: func.label,
            line: { color: func.color, width: func.lineWidth },
            connectgaps: false,
            hovertemplate: ''
          };
        }
      }

      // Fallback para modos no implementados
      return {
        type: 'scatter' as const,
        mode: 'lines' as const,
        x: [],
        y: [],
        name: func.label,
        line: { color: func.color, width: func.lineWidth },
        connectgaps: false,
        hovertemplate: ''
      };
    }).filter(trace => trace !== null);

    // Agregar objetos geométricos
    const geometryTraces = createGeometryTraces(geometricObjects);
    
    data = [...functionTraces, ...geometryTraces];

    // Detectar si hay funciones 3D (para futuras implementaciones)
    const has3D = false; // functions.some(f => f.visible && f.mode === 'surface3d');
    if (has3D) {
      layout.title = { text: 'GebraUI - 3D', font: { size: 14 } };
    } else {
      layout.title = { text: 'GebraUI', font: { size: 14 } };
    }

    return { data, layout, config };
  }, [functions, geometricObjects, zoom, showGrid, selectedTool, maxSamples, samples1D, gridN, createGeometryTraces]);

  const [showHelpPanel, setShowHelpPanel] = React.useState(false);

  return (
    <div className="flex-1 relative h-full">
      {/* Área de gráfico que ocupa toda la altura disponible */}
      <div className="absolute inset-0 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="w-full h-full">
          <Plot
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            data={plotData.data as any}
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            layout={{ ...plotData.layout, height: undefined, autosize: true } as any}
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            config={plotData.config as any}
            style={{ width: '100%', height: '100%' }}
            useResizeHandler={true}
            onRelayout={(eventdata: Record<string, unknown>) => {
              if (eventdata['xaxis.range[0]'] !== undefined) {
                onZoomChange({
                  x: [eventdata['xaxis.range[0]'] as number, eventdata['xaxis.range[1]'] as number],
                  y: [eventdata['yaxis.range[0]'] as number, eventdata['yaxis.range[1]'] as number]
                });
              }
            }}
            onClick={(eventdata: { points?: { x: unknown; y: unknown }[] }) => {
              if (onPlotClick && eventdata.points && eventdata.points.length > 0) {
                const point = eventdata.points[0];
                if (typeof point.x === 'number' && typeof point.y === 'number') {
                  onPlotClick(point.x, point.y);
                }
              }
            }}
          />
        </div>
      </div>

      {/* Mini panel de estado flotante (esquina superior derecha) */}
      <div className="absolute top-4 right-4 z-20 backdrop-blur-xl bg-white/90 rounded-lg border border-white/30 shadow-lg shadow-black/10 p-3 text-xs">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <span className="text-gray-700">{functions.filter(f => f.visible).length} funciones</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-gray-700">{geometricObjects.filter(o => o.visible).length} objetos</span>
          </div>
        </div>
      </div>

      {/* Zoom info flotante (esquina superior izquierda) */}
      <div className="absolute top-4 left-4 z-20 backdrop-blur-xl bg-white/90 rounded-lg border border-white/30 shadow-lg shadow-black/10 p-3 text-xs">
        <div className="text-gray-700 space-y-1">
          <div>x: [{zoom.x[0].toFixed(2)}, {zoom.x[1].toFixed(2)}]</div>
          <div>y: [{zoom.y[0].toFixed(2)}, {zoom.y[1].toFixed(2)}]</div>
        </div>
      </div>

      {/* Botón de ayuda flotante */}
      <button
        onClick={() => setShowHelpPanel(!showHelpPanel)}
        className={`absolute bottom-4 left-4 z-20 p-3 rounded-full backdrop-blur-xl border shadow-lg transition-all duration-300 group ${
          showHelpPanel 
            ? 'bg-blue-500 text-white border-blue-400/30 shadow-blue-500/30' 
            : 'bg-white/90 text-gray-700 border-white/30 shadow-black/10 hover:bg-blue-50 hover:text-blue-600'
        }`}
        title="Mostrar/Ocultar Ayuda"
      >
        <svg className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </button>

      {/* Panel de ayuda deslizante */}
      <div className={`absolute bottom-0 left-0 right-0 z-30 transform transition-all duration-500 ease-out ${
        showHelpPanel 
          ? 'translate-y-0 opacity-100' 
          : 'translate-y-full opacity-0 pointer-events-none'
      }`}>
        <div className="backdrop-blur-xl bg-white/95 border-t border-white/30 shadow-2xl shadow-black/20 p-6">
          <div className="max-h-64 overflow-y-auto">
            {/* Header del panel de ayuda */}
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Ayuda de GebraUI
              </h3>
              <button
                onClick={() => setShowHelpPanel(false)}
                className="p-1 rounded-lg hover:bg-gray-100/50 transition-colors duration-200 group"
              >
                <svg className="w-5 h-5 text-gray-600 group-hover:text-gray-800 transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Contenido de la ayuda en formato de tarjetas */}
            <div className="grid md:grid-cols-3 gap-4">
              {/* Atajos de teclado */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-100/50 rounded-lg p-4 border border-blue-200/50">
                <h4 className="font-semibold text-blue-800 mb-3 flex items-center gap-2">
                  ⌨️ Atajos de Teclado
                </h4>
                <div className="space-y-2 text-sm text-blue-700">
                  <div className="flex justify-between items-center">
                    <span>Zoom In/Out:</span>
                    <div className="flex gap-1">
                      <kbd className="px-2 py-1 bg-white rounded border text-xs">+</kbd>
                      <kbd className="px-2 py-1 bg-white rounded border text-xs">-</kbd>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Vista completa:</span>
                    <kbd className="px-2 py-1 bg-white rounded border text-xs">Ctrl+0</kbd>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Cuadrícula:</span>
                    <kbd className="px-2 py-1 bg-white rounded border text-xs">G</kbd>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Herramienta Mover:</span>
                    <kbd className="px-2 py-1 bg-white rounded border text-xs">M</kbd>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Herramienta Zoom:</span>
                    <kbd className="px-2 py-1 bg-white rounded border text-xs">Z</kbd>
                  </div>
                </div>
              </div>

              {/* Tipos de función */}
              <div className="bg-gradient-to-br from-green-50 to-green-100/50 rounded-lg p-4 border border-green-200/50">
                <h4 className="font-semibold text-green-800 mb-3 flex items-center gap-2">
                  📊 Tipos de Función
                </h4>
                <div className="space-y-2 text-sm text-green-700">
                  <div>• <strong>Cartesianas:</strong> y = f(x)</div>
                  <div>• <strong>Paramétricas:</strong> x(t), y(t)</div>
                  <div>• <strong>Polares:</strong> r = f(θ)</div>
                  <div>• <strong>Implícitas:</strong> F(x,y) = 0</div>
                  <div className="mt-2 pt-2 border-t border-green-200">
                    <div><strong>Constantes:</strong> pi, e</div>
                  </div>
                </div>
              </div>

              {/* Herramientas geométricas */}
              <div className="bg-gradient-to-br from-purple-50 to-purple-100/50 rounded-lg p-4 border border-purple-200/50">
                <h4 className="font-semibold text-purple-800 mb-3 flex items-center gap-2">
                  📐 Geometría
                </h4>
                <div className="space-y-2 text-sm text-purple-700">
                  <div>• <strong>Puntos:</strong> Clic en el gráfico</div>
                  <div>• <strong>Rectas:</strong> Dos puntos</div>
                  <div>• <strong>Segmentos:</strong> Conecta puntos</div>
                  <div>• <strong>Círculos:</strong> Centro y radio</div>
                  <div>• <strong>Perpendiculares:</strong> Auto</div>
                  <div>• <strong>Paralelas:</strong> Auto</div>
                  <div className="mt-2 pt-2 border-t border-purple-200">
                    <div><strong>Interacción:</strong> Clic y arrastra</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Controles del mouse */}
            <div className="mt-4 p-3 bg-gradient-to-r from-gray-50 to-gray-100/50 rounded-lg border border-gray-200/50">
              <h4 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                🖱️ Controles del Mouse
              </h4>
              <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-700">
                <div><strong>Rueda:</strong> Zoom in/out</div>
                <div><strong>Arrastrar:</strong> Mover vista</div>
                <div><strong>Clic:</strong> Crear objetos</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
