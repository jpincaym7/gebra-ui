// Constants for GeoGebra App
import { 
  Calculator, 
  Play, 
  Pause, 
  RotateCcw, 
  Grid3x3, 
  Eye,
  EyeOff,
  Trash2,
  Plus,
  Keyboard,
  ChevronUp,
  ChevronDown,
  ZoomIn,
  ZoomOut,
  Move,
  Info,
  Settings2,
  Download,
  Upload,
  Home,
  MousePointer,
  Circle,
  Minus,
  ArrowRight,
  Divide,
  PlusCircle
} from 'lucide-react';
import { ToolType, GeometryToolType } from './types';

export const FUNCTION_LETTERS = ['f', 'g', 'h', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'z'];

export const PROFESSIONAL_COLORS = [
  '#2563eb', // Azul principal
  '#dc2626', // Rojo
  '#059669', // Verde
  '#7c3aed', // Púrpura
  '#ea580c', // Naranja
  '#0891b2', // Cian
  '#be185d', // Rosa
  '#65a30d', // Lima
  '#374151', // Gris oscuro
  '#0d9488', // Teal
];

export const VIEW_TOOLS: ToolType[] = [
  { id: 'pan', icon: Move, label: 'Mover', tooltip: 'Arrastrar para mover la vista (como GeoGebra)', category: 'view' },
  { id: 'zoom', icon: ZoomIn, label: 'Zoom', tooltip: 'Seleccionar área para hacer zoom', category: 'view' },
  { id: 'zoomIn', icon: ZoomIn, label: 'Zoom +', tooltip: 'Acercar vista (zoom inteligente)', category: 'view' },
  { id: 'zoomOut', icon: ZoomOut, label: 'Zoom -', tooltip: 'Alejar vista (zoom inteligente)', category: 'view' },
  { id: 'home', icon: Home, label: 'Ajustar', tooltip: 'Ajustar vista a las funciones', category: 'view' },
  { id: 'settings', icon: Settings2, label: 'Config', tooltip: 'Configuración del gráfico', category: 'view' }
];

export const GEOMETRY_TOOLS: GeometryToolType[] = [
  { 
    id: 'select', 
    icon: MousePointer, 
    label: 'Seleccionar', 
    tooltip: 'Seleccionar y mover objetos',
    category: 'geometry'
  },
  { 
    id: 'point', 
    icon: Circle, 
    label: 'Punto', 
    tooltip: 'Crear un punto en el plano',
    category: 'geometry',
    requiresPoints: 0,
    createsObject: 'point'
  },
  { 
    id: 'line', 
    icon: Minus, 
    label: 'Recta', 
    tooltip: 'Crear una recta que pasa por dos puntos',
    category: 'geometry',
    requiresPoints: 2,
    createsObject: 'line'
  },
  { 
    id: 'segment', 
    icon: Minus, 
    label: 'Segmento', 
    tooltip: 'Crear un segmento entre dos puntos',
    category: 'geometry',
    requiresPoints: 2,
    createsObject: 'segment'
  },
  { 
    id: 'ray', 
    icon: ArrowRight, 
    label: 'Rayo', 
    tooltip: 'Crear un rayo desde un punto hacia otro',
    category: 'geometry',
    requiresPoints: 2,
    createsObject: 'ray'
  },
  { 
    id: 'perpendicular', 
    icon: Plus, 
    label: 'Perpendicular', 
    tooltip: 'Crear una recta perpendicular a otra recta/segmento',
    category: 'geometry',
    requiresPoints: 1,
    createsObject: 'line'
  },
  { 
    id: 'parallel', 
    icon: Divide, 
    label: 'Paralela', 
    tooltip: 'Crear una recta paralela a otra recta/segmento',
    category: 'geometry',
    requiresPoints: 1,
    createsObject: 'line'
  },
  { 
    id: 'circle-center-point', 
    icon: Circle, 
    label: 'Círculo', 
    tooltip: 'Crear un círculo con centro y punto en la circunferencia',
    category: 'geometry',
    requiresPoints: 2,
    createsObject: 'circle'
  },
  { 
    id: 'midpoint', 
    icon: PlusCircle, 
    label: 'Punto Medio', 
    tooltip: 'Crear el punto medio entre dos puntos',
    category: 'geometry',
    requiresPoints: 2,
    createsObject: 'point'
  }
];

export const TOOLS: ToolType[] = [...VIEW_TOOLS, ...GEOMETRY_TOOLS];

export const KEYBOARD_TABS = [
  { id: '123', label: '123', icon: '123' },
  { id: 'fx', label: 'f(x)', icon: 'f(x)' },
  { id: 'abc', label: 'ABC', icon: 'ABC' },
  { id: 'symbols', label: '#&-', icon: '#&-' }
];

export const DEFAULT_ZOOM: { x: [number, number]; y: [number, number] } = { 
  x: [-20, 20], 
  y: [-15, 15] 
};
