'use client';
import React from 'react';
import Image from 'next/image';
import { Ruler, Eye, EyeOff, Trash2, Plus, Palette } from 'lucide-react';
import { GeometricObject, Point, Line, Circle } from './types';
import { Tooltip } from './Tooltip';
import { PROFESSIONAL_COLORS } from './constants';

interface GeometryPanelProps {
  objects: GeometricObject[];
  selectedObject: string | null;
  onObjectSelect: (id: string) => void;
  onObjectUpdate: (id: string, field: string, value: string | number | boolean) => void;
  onObjectRemove: (id: string) => void;
  onObjectAdd: () => void;
}

export const GeometryPanel: React.FC<GeometryPanelProps> = ({
  objects,
  selectedObject,
  onObjectSelect,
  onObjectUpdate,
  onObjectRemove,
  onObjectAdd
}) => {
  const getObjectIcon = (type: string) => {
    switch (type) {
      case 'point': return '●';
      case 'line': return '—';
      case 'segment': return '―';
      case 'ray': return '→';
      case 'circle': return '○';
      case 'perpendicular': return '⊥';
      case 'parallel': return '∥';
      default: return '○';
    }
  };

  const getObjectDescription = (obj: GeometricObject) => {
    switch (obj.type) {
      case 'point':
        const point = obj.data as Point;
        return `(${point.x.toFixed(2)}, ${point.y.toFixed(2)})`;
      case 'line':
      case 'segment':
      case 'ray':
        const line = obj.data as Line;
        return `A través de ${line.point1} y ${line.point2}`;
      case 'circle':
        const circle = obj.data as Circle;
        if (circle.radius) {
          return `Centro: ${circle.centerPoint}, r = ${circle.radius.toFixed(2)}`;
        } else {
          return `Centro: ${circle.centerPoint}, punto: ${circle.radiusPoint}`;
        }
      default:
        return 'Objeto geométrico';
    }
  };

  return (
    <div className="p-4 bg-white border-t border-gray-200">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-purple-50 rounded-lg">
            <Image 
              src="https://www.clipartmax.com/png/small/336-3369986_geometry-outline-by-smashicons-form-icon-geometric-shape-outline-png.png"
              alt="Geometry Icon"
              width={16}
              height={16}
              className="w-4 h-4"
            />
          </div>
          <div>
            <h3 className="text-base font-semibold text-gray-800">
              Geometría
            </h3>
            <p className="text-xs text-gray-500">
              {objects.length} objeto{objects.length !== 1 ? 's' : ''} creado{objects.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>
        <div className="relative">
          <Tooltip content="Crear objeto geométrico">
            <button 
              onClick={onObjectAdd}
              className="p-2 text-white bg-purple-500 hover:bg-purple-600 rounded-lg shadow-sm hover:shadow-md transition-all duration-200"
            >
              <Plus className="w-4 h-4" />
            </button>
          </Tooltip>
        </div>
      </div>
      
      <div className="space-y-3">
        {objects.length === 0 ? (
          <div className="text-center py-6 bg-gray-50 rounded-lg border border-dashed border-gray-300">
            <div className="mb-3">
              <Image 
                src="https://www.clipartmax.com/png/small/336-3369986_geometry-outline-by-smashicons-form-icon-geometric-shape-outline-png.png"
                alt="Geometry Icon"
                width={40}
                height={40}
                className="w-10 h-10 mx-auto opacity-40"
              />
            </div>
            <h4 className="text-sm font-medium text-gray-600 mb-1">No hay objetos geométricos</h4>
            <p className="text-xs text-gray-500">Usa las herramientas de geometría para crear puntos, rectas, etc.</p>
          </div>
        ) : (
          objects.map(obj => (
            <div 
              key={obj.id} 
              className={`p-3 rounded-lg border transition-all duration-150 cursor-pointer bg-white hover:shadow-sm ${
                selectedObject === obj.id 
                  ? 'border-purple-300 bg-purple-50 shadow-sm' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => onObjectSelect(obj.id)}
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg" style={{ color: obj.color }}>
                  {getObjectIcon(obj.type)}
                </span>
                <span className="text-sm font-medium text-gray-800 flex-1">
                  {obj.label || `${obj.type.charAt(0).toUpperCase()}${obj.type.slice(1)} ${obj.id.slice(-4)}`}
                </span>
                <div className="flex gap-1">
                  <Tooltip content={obj.visible ? "Ocultar objeto" : "Mostrar objeto"}>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onObjectUpdate(obj.id, 'visible', !obj.visible);
                      }}
                      className={`p-1.5 rounded-md transition-colors duration-150 ${
                        obj.visible 
                          ? 'text-green-600 bg-green-100 hover:bg-green-200' 
                          : 'text-gray-400 bg-gray-100 hover:bg-gray-200'
                      }`}
                    >
                      {obj.visible ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                    </button>
                  </Tooltip>
                  <Tooltip content="Eliminar objeto">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onObjectRemove(obj.id);
                      }}
                      className="p-1.5 rounded-md text-red-500 bg-red-100 hover:bg-red-200 transition-colors duration-150"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </Tooltip>
                </div>
              </div>

              <div className="text-xs text-gray-600 mb-2">
                {getObjectDescription(obj)}
              </div>

              {/* Controles de color */}
              <div className="flex items-center gap-2">
                <Palette className="w-3 h-3 text-gray-400" />
                <div className="flex gap-1">
                  {PROFESSIONAL_COLORS.slice(0, 6).map(color => (
                    <button
                      key={color}
                      onClick={(e) => {
                        e.stopPropagation();
                        onObjectUpdate(obj.id, 'color', color);
                      }}
                      className={`w-4 h-4 rounded-full border-2 transition-all duration-150 ${
                        obj.color === color 
                          ? 'border-gray-600 scale-110' 
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              {/* Etiqueta editable */}
              {selectedObject === obj.id && (
                <div className="mt-3 pt-3 border-t border-gray-200">
                  <label className="text-xs font-medium text-gray-600 block mb-1">Etiqueta</label>
                  <input
                    type="text"
                    value={obj.label || ''}
                    onChange={(e) => onObjectUpdate(obj.id, 'label', e.target.value)}
                    placeholder={`${obj.type} ${obj.id.slice(-4)}`}
                    className="w-full px-2 py-1 text-xs border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white"
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Información de ayuda */}
      <div className="mt-4 p-3 bg-purple-50 rounded-lg border border-purple-200">
        <div className="text-xs text-purple-700 font-medium mb-1">💡 Herramientas de Geometría</div>
        <div className="text-xs text-purple-600 space-y-1">
          <div>• <strong>Punto:</strong> Clic en el plano</div>
          <div>• <strong>Recta:</strong> Clic en dos puntos</div>
          <div>• <strong>Perpendicular:</strong> Clic en recta + punto</div>
          <div>• <strong>Círculo:</strong> Centro + punto en circunferencia</div>
        </div>
      </div>
    </div>
  );
};
