# GeoGebra App - Estructura Modular

Este componente ha sido refactorizado siguiendo las mejores prácticas de React y TypeScript para mejorar la mantenibilidad y reutilización del código.

## Estructura de Archivos

```
src/components/GeoGebraApp/
├── index.tsx                    # Componente principal
├── types.ts                     # Definiciones de tipos TypeScript
├── constants.ts                 # Constantes y configuraciones
├── mathUtils.ts                 # Utilidades matemáticas
├── exports.ts                   # Exportaciones centralizadas
├── useGeoGebraState.ts          # Hook para manejo de estado
├── usePlotData.ts               # Hook para generación de datos
├── useAnimation.ts              # Hook para animaciones
├── Header.tsx                   # Componente del header
├── Sidebar.tsx                  # Componente del sidebar
├── FunctionsPanel.tsx           # Panel de funciones
├── ParametersPanel.tsx          # Panel de parámetros
├── PlotArea.tsx                 # Área del gráfico
├── Tooltip.tsx                  # Componente de tooltip
├── IntegratedKeyboardPanel.tsx  # Panel de teclado virtual
├── NumberPad.tsx                # Teclado numérico
├── FunctionPad.tsx              # Teclado de funciones
├── LetterPad.tsx                # Teclado de letras
└── SymbolPad.tsx                # Teclado de símbolos
```

## Principales Mejoras

### 1. **Separación de Responsabilidades**
- Cada componente tiene una responsabilidad específica
- Los hooks manejan lógica específica (estado, datos, animación)
- Utilidades matemáticas separadas

### 2. **Hooks Personalizados**
- `useGeoGebraState`: Maneja todo el estado de la aplicación
- `usePlotData`: Genera los datos para el gráfico
- `useAnimation`: Controla las animaciones de parámetros

### 3. **Componentes Reutilizables**
- `Tooltip`: Componente de tooltip reutilizable
- `KeyboardButton`: Botón base para el teclado virtual
- Paneles modulares para diferentes secciones

### 4. **Tipado Fuerte**
- Interfaces TypeScript bien definidas
- Props tipadas para todos los componentes
- Enums para valores constantes

### 5. **Constantes Centralizadas**
- Colores profesionales
- Configuraciones por defecto
- Herramientas y pestañas del teclado

## Uso del Componente

```tsx
import GeoGebraApp from './components/GeoGebraApp';

function App() {
  return (
    <div>
      <GeoGebraApp />
    </div>
  );
}
```

## Importaciones Específicas

Si necesitas usar componentes o utilidades específicas:

```tsx
import { 
  Header, 
  Sidebar, 
  FunctionsPanel,
  useGeoGebraState,
  evaluateExpression 
} from './components/GeoGebraApp/exports';
```

## Características Técnicas

### Performance
- Memoización de componentes pesados
- Hooks optimizados con `useCallback` y `useMemo`
- Renderizado condicional inteligente

### Accesibilidad
- Tooltips informativos
- Navegación por teclado
- Labels semánticos

### Responsive Design
- Layout adaptativo
- Componentes flexibles
- Tipografía escalable

## Extensibilidad

La nueva estructura facilita:
- Agregar nuevos tipos de gráficos
- Personalizar temas y colores
- Implementar nuevas funciones matemáticas
- Añadir herramientas de análisis

## Testing

Cada componente puede ser probado de forma independiente:

```tsx
import { render } from '@testing-library/react';
import { FunctionsPanel } from './components/GeoGebraApp';

test('renders function panel', () => {
  render(<FunctionsPanel {...mockProps} />);
});
```
