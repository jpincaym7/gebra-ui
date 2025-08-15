# 🔄 Diagrama de Flujo - GebraUI

## 📊 **Flujo Principal de la Aplicación**

```
┌─────────────────────────────────────────────────────────────┐
│                    GEBRAUI APP                              │
│                                                             │
│  ┌─────────────┐  ┌──────────────────┐  ┌────────────────┐ │
│  │   HEADER    │  │    SIDEBAR       │  │   PLOT AREA    │ │
│  │             │  │                  │  │                │ │
│  │ • Zoom      │  │ ┌──────────────┐ │  │ • Plotly.js    │ │
│  │ • Pan       │  │ │  FUNCTIONS   │ │  │ • Interactivo  │ │
│  │ • Grid      │  │ │  PANEL       │ │  │ • Responsive   │ │
│  │ • Settings  │  │ └──────────────┘ │  │ • Renderizado  │ │
│  └─────────────┘  │ ┌──────────────┐ │  │   en tiempo    │ │
│                   │ │  GEOMETRY    │ │  │   real         │ │
│                   │ │  PANEL       │ │  └────────────────┘ │
│                   │ └──────────────┘ │                     │
│                   └──────────────────┘                     │
└─────────────────────────────────────────────────────────────┘
```

## 🧮 **Flujo de Creación de Funciones**

```
Usuario escribe expresión
          ↓
┌─────────────────────────┐
│    MathEvaluator.tsx    │ ← Validación en tiempo real
│  • Parsing con MathJS  │
│  • Detección de errores │
│  • Preview del resultado│
└─────────────────────────┘
          ↓
┌─────────────────────────┐
│   Auto-detectar tipo    │
│ • y = f(x) → Cartesiana │
│ • x(t),y(t) → Paramétrica│
│ • r(θ) → Polar          │
│ • F(x,y)=0 → Implícita  │
└─────────────────────────┘
          ↓
┌─────────────────────────┐
│  useGeoGebraState.ts    │ ← Estado global actualizado
│ • functions[] array     │
│ • selectedFunction      │
│ • Trigger re-render     │
└─────────────────────────┘
          ↓
┌─────────────────────────┐
│     PlotArea.tsx        │ ← Renderizado visual
│ • createLinspace()      │
│ • safeEvaluate()        │
│ • Plotly traces         │
│ • Configuración visual  │
└─────────────────────────┘
```

## 📐 **Flujo de Construcción Geométrica**

```
1. SELECCIÓN DE HERRAMIENTA
┌─────────────────────────┐
│  GeometryToolbar.tsx    │
│ • Usuario selecciona    │
│   herramienta (ej: Recta)│
│ • setGeometryTool()     │
└─────────────────────────┘
          ↓
2. INSTRUCCIONES
┌─────────────────────────┐
│  Mostrar instrucciones  │
│ "Selecciona el primer   │
│  punto para la recta"   │
└─────────────────────────┘
          ↓
3. CLIC EN PLANO
┌─────────────────────────┐
│   PlotArea onClick      │
│ • Captura coordenadas   │
│   (x, y)                │
│ • handlePlotClick()     │
└─────────────────────────┘
          ↓
4. PROCESAMIENTO
┌─────────────────────────┐
│    useGeometry.ts       │
│ • Detectar objetos      │
│   cercanos              │
│ • initializeConstruction│
│   o continueConstruction│
└─────────────────────────┘
          ↓
5. CÁLCULO GEOMÉTRICO
┌─────────────────────────┐
│   GeometryEngine.ts     │
│ • createPoint()         │
│ • createLine()          │
│ • createPerpendicular() │
│ • updateDependencies()  │
└─────────────────────────┘
          ↓
6. RENDERIZADO
┌─────────────────────────┐
│ createGeometryTraces()  │
│ • Convertir a Plotly    │
│   traces                │
│ • Aplicar estilos       │
│ • Actualizar PlotArea   │
└─────────────────────────┘
```

## 🔄 **Gestión de Estado (Hooks)**

```
┌─────────────────────────┐
│  useGeoGebraState.ts    │ ← Hook principal
│                         │
│ Estados:                │
│ • functions[]           │
│ • selectedFunction      │
│ • zoom                  │
│ • showGrid              │
│ • selectedTool          │
│ • showKeyboard          │
│                         │
│ Funciones:              │
│ • addFunction()         │
│ • updateFunction()      │
│ • removeFunction()      │
│ • handleToolClick()     │
└─────────────────────────┘
          ↕️
┌─────────────────────────┐
│    useGeometry.ts       │ ← Hook de geometría
│                         │
│ Estados:                │
│ • geometricObjects[]    │
│ • selectedGeometryTool  │
│ • selectedObject        │
│ • constructionStep      │
│                         │
│ Funciones:              │
│ • handlePlotClick()     │
│ • updateGeometricObject │
│ • setGeometryTool()     │
└─────────────────────────┘
```

## 🎨 **Pipeline de Renderizado**

```
DATOS → PROCESAMIENTO → VISUALIZACIÓN

┌─────────────┐    ┌──────────────┐    ┌─────────────┐
│ Funciones   │───▶│ MathJS       │───▶│ Plotly      │
│ matemáticas │    │ • Evaluación │    │ traces      │
│             │    │ • Muestreo   │    │             │
└─────────────┘    └──────────────┘    └─────────────┘

┌─────────────┐    ┌──────────────┐    ┌─────────────┐
│ Objetos     │───▶│ Geometry     │───▶│ Plotly      │
│ geométricos │    │ Engine       │    │ traces      │
│             │    │ • Cálculos   │    │             │
└─────────────┘    └──────────────┘    └─────────────┘
                                              │
                                              ▼
                                    ┌─────────────┐
                                    │ PlotArea    │
                                    │ • Combinar  │
                                    │   traces    │
                                    │ • Configurar│
                                    │   layout    │
                                    │ • Render    │
                                    └─────────────┘
```

## 🔧 **Arquitectura de Componentes**

```
index.tsx (Root)
│
├── Header.tsx
│   ├── Zoom tools
│   ├── Pan tools
│   └── Configuration
│
├── Sidebar.tsx
│   ├── Tab Navigation
│   ├── FunctionsPanel.tsx
│   │   ├── Function Editor
│   │   ├── MathEvaluator.tsx
│   │   └── Function List
│   └── GeometryPanel.tsx
│       ├── GeometryToolbar.tsx
│       └── Object List
│
└── PlotArea.tsx
    ├── Plotly Integration
    ├── Function Rendering
    ├── Geometry Rendering
    └── Interaction Handling
```

## 📊 **Tipos de Datos Principales**

```typescript
// Función matemática
interface FunctionType {
  id: number
  expression: string
  mode: 'cartesian' | 'parametric' | 'polar' | 'implicit'
  color: string
  visible: boolean
  label: string
  lineWidth: number
}

// Objeto geométrico
interface GeometricObject {
  id: string
  type: 'point' | 'line' | 'circle' | 'perpendicular'
  label?: string
  color: string
  visible: boolean
  data: Point | Line | Circle
  dependencies: string[]
}

// Punto geométrico
interface Point {
  id: string
  x: number
  y: number
  draggable: boolean
}
```

## 🎯 **Ejemplos de Interacción**

### **Ejemplo 1: Crear función y² = x**
```
1. Usuario va a pestaña "Funciones"
2. Hace clic en "+" 
3. Escribe "x^2" en el editor
4. Sistema detecta → Cartesiana
5. MathJS valida → ✅ Válida
6. PlotArea renderiza parábola
7. Usuario ajusta color/estilo
```

### **Ejemplo 2: Construir triángulo**
```
1. Usuario va a pestaña "Geometría"
2. Selecciona herramienta "Punto"
3. Hace 3 clics → Crea puntos A, B, C
4. Selecciona herramienta "Segmento"
5. Clic en A, luego B → Segmento AB
6. Clic en B, luego C → Segmento BC  
7. Clic en C, luego A → Segmento CA
8. ¡Triángulo completado!
```

### **Ejemplo 3: Perpendicular**
```
1. Usuario tiene recta AB existente
2. Selecciona herramienta "Perpendicular"
3. Clic en recta AB
4. Clic en punto P
5. GeometryEngine calcula perpendicular
6. Se renderiza automáticamente
```

## 🚀 **Performance y Optimización**

```
OPTIMIZACIONES IMPLEMENTADAS:

┌─────────────────────────┐
│ React Optimizations     │
│ • useMemo para cálculos │
│ • useCallback para      │
│   funciones estables    │
│ • React.memo para       │
│   componentes puros     │
└─────────────────────────┘

┌─────────────────────────┐
│ Plotly Optimizations    │
│ • Dynamic import        │
│ • Trace reuse           │
│ • Efficient updates     │
│ • Memory management     │
└─────────────────────────┘

┌─────────────────────────┐
│ Math Optimizations      │
│ • Sampling inteligente  │
│ • Caché de resultados   │
│ • Validación temprana   │
│ • Error handling        │
└─────────────────────────┘
```

Este es el flujo completo de cómo funciona GebraUI. La aplicación está diseñada para ser **modular, escalable y eficiente**, con cada componente teniendo responsabilidades bien definidas. 🎯🚀
