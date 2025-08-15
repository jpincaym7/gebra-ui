// Types and interfaces for GeoGebra App
export type FunctionMode = 'cartesian' | 'parametric' | 'polar' | 'implicit';

// Tipos para objetos geométricos
export type GeometricObjectType = 'point' | 'line' | 'perpendicular' | 'parallel' | 'segment' | 'ray' | 'circle' | 'polygon';

export interface Point {
  id: string;
  x: number;
  y: number;
  label?: string;
  color: string;
  size: number;
  visible: boolean;
  draggable: boolean;
  fixed: boolean;
}

export interface Line {
  id: string;
  type: 'line' | 'segment' | 'ray';
  point1: string; // ID del primer punto
  point2: string; // ID del segundo punto
  label?: string;
  color: string;
  lineWidth: number;
  visible: boolean;
  style: 'solid' | 'dashed' | 'dotted';
}

export interface GeometricObject {
  id: string;
  type: GeometricObjectType;
  label?: string;
  color: string;
  visible: boolean;
  data: Point | Line | Circle; // Datos específicos según el tipo
  dependencies: string[]; // IDs de objetos de los que depende
}

export interface Circle {
  id: string;
  centerPoint: string; // ID del punto centro
  radiusPoint?: string; // ID del punto que define el radio
  radius?: number; // Radio fijo
  label?: string;
  color: string;
  lineWidth: number;
  visible: boolean;
  style: 'solid' | 'dashed' | 'dotted';
  filled: boolean;
  fillColor?: string;
}

export interface FunctionTemplate {
  name: string;
  mode: FunctionMode;
  expression: string;
  expressionY?: string;
  paramMin?: number;
  paramMax?: number;
  description: string;
  icon: string;
}

export interface FunctionType {
  id: number;
  expression: string;
  color: string;
  visible: boolean;
  label: string;
  lineWidth: number;
  mode: FunctionMode;
  // Para funciones paramétricas
  expressionY?: string;
  paramMin?: number;
  paramMax?: number;
}

export interface ParameterType {
  id: number;
  name: string;
  value: number;
  min: number;
  max: number;
  step: number;
}

export interface PlotDataType {
  x: (number | null)[];
  y: (number | null)[];
  type: string;
  mode: string;
  name: string;
  line?: { color: string; width: number };
  marker?: { color: string; size: number };
  connectgaps: boolean;
  hovertemplate: string;
}

export interface ZoomState {
  x: [number, number];
  y: [number, number];
}

export interface TooltipProps {
  children: React.ReactNode;
  content?: string;
  position?: 'top' | 'bottom' | 'left' | 'right';
}

export interface KeyboardPanelProps {
  visible: boolean;
  onClose: () => void;
}

export interface ToolType {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  tooltip: string;
  category?: 'view' | 'function' | 'geometry';
}

// Herramientas geométricas
export interface GeometryToolType extends ToolType {
  id: GeometryToolId;
  category: 'geometry';
  requiresPoints?: number; // Número de puntos necesarios
  createsObject?: GeometricObjectType;
}

export type GeometryToolId = 
  | 'select' 
  | 'point' 
  | 'line' 
  | 'segment' 
  | 'ray' 
  | 'perpendicular' 
  | 'parallel' 
  | 'circle-center-point' 
  | 'circle-center-radius'
  | 'angle'
  | 'distance'
  | 'midpoint';

export type KeyboardTab = '123' | 'fx' | 'abc' | 'symbols';
