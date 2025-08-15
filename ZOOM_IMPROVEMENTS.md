# Mejoras de Zoom Estilo GeoGebra

Este documento describe las mejoras implementadas en el sistema de zoom para que funcione de manera similar a GeoGebra.

## 🎯 Funcionalidades Implementadas

### 1. **Zoom Inteligente**
- **Zoom hacia el centro**: Como GeoGebra, el zoom ahora se realiza hacia el centro del área visible en lugar de expandir/contraer desde el origen
- **Factores de zoom precisos**: Zoom In (0.7x) y Zoom Out (1.4x) para un control más suave
- **Límites de zoom**: Evita zooms extremos (rango mínimo: 0.001, máximo: 1000)

### 2. **Herramientas de Navegación Mejoradas**
- **Organización visual**: Las herramientas están agrupadas por función:
  - Navegación: Mover, Zoom
  - Zoom: Zoom In, Zoom Out, Ajustar
  - Configuración: Settings
- **Tooltips informativos**: Cada herramienta tiene descripciones claras
- **Estados visuales**: Herramienta activa claramente indicada

### 3. **Atajos de Teclado (Estilo GeoGebra)**
- **`+` o `=`**: Zoom In
- **`-`**: Zoom Out  
- **`Ctrl+0`**: Ajustar vista a las funciones
- **`G`**: Alternar cuadrícula
- **`M`**: Activar herramienta Mover
- **`Z`**: Activar herramienta Zoom

### 4. **Funcionalidades Nativas de Plotly**
- **Zoom con rueda del mouse**: Habilitado para zoom natural
- **Barra de herramientas mejorada**: Configurada para mostrar herramientas relevantes
- **Doble clic**: Resetea y ajusta automáticamente el zoom

### 5. **Vista de Ajuste Inteligente**
- **Función "Ajustar"**: Analiza las funciones visibles y ajusta el zoom óptimo
- **Rango adaptativo**: Usa rangos optimizados cuando hay funciones activas
- **Fallback inteligente**: Vuelve al zoom por defecto si no hay funciones

## 🎨 Mejoras de UI/UX

### Header Reorganizado
```tsx
// Sección de navegación
[Mover] [Zoom] | [Zoom+] [Zoom-] [Ajustar] | [Config] | [Grid] [Tooltips]
```

### Información de Ayuda
- **Coordenadas de zoom actuales**: Muestra el rango x e y visible
- **Atajos de teclado**: Panel informativo con todos los atajos disponibles
- **Funciones activas**: Contador y tipos de funciones visibles
- **Herramienta activa**: Indicador visual claro

## 🔧 Implementación Técnica

### Zoom Centrado
```typescript
const zoomToCenter = useCallback((factor: number) => {
  setZoom(prev => {
    const centerX = (prev.x[0] + prev.x[1]) / 2;
    const centerY = (prev.y[0] + prev.y[1]) / 2;
    const rangeX = (prev.x[1] - prev.x[0]) * factor;
    const rangeY = (prev.y[1] - prev.y[0]) * factor;
    
    // Aplicar límites y centrar
    const newRangeX = Math.max(minRange, Math.min(maxRange, rangeX));
    const newRangeY = Math.max(minRange, Math.min(maxRange, rangeY));
    
    return {
      x: [centerX - newRangeX / 2, centerX + newRangeX / 2],
      y: [centerY - newRangeY / 2, centerY + newRangeY / 2]
    };
  });
}, []);
```

### Configuración de Plotly
```typescript
const config = {
  scrollZoom: true,        // Zoom con rueda del mouse
  doubleClick: 'reset+autosize', // Doble clic para resetear
  displayModeBar: true,    // Mostrar barra de herramientas
  // ... otros ajustes
};
```

## 🚀 Próximas Mejoras Sugeridas

1. **Zoom a selección**: Permitir seleccionar un área específica para hacer zoom
2. **Zoom con gestos**: Soporte para dispositivos táctiles
3. **Historial de zoom**: Botones adelante/atrás para navegación
4. **Zoom a función**: Zoom automático a una función específica
5. **Bookmarks de vista**: Guardar y restaurar vistas específicas

## 📝 Notas de Uso

- Los atajos de teclado solo funcionan cuando no hay un input activo
- El zoom con rueda del mouse es nativo de Plotly y muy responsivo
- La función "Ajustar" es inteligente y se adapta al contenido
- Todos los cambios son retrocompatibles con el código existente

## 🎯 Experiencia de Usuario

El sistema de zoom ahora proporciona una experiencia muy similar a GeoGebra:
- **Zoom suave y predecible**
- **Navegación intuitiva**
- **Atajos familiares**
- **Retroalimentación visual clara**
- **Funcionalidades profesionales**

Estas mejoras hacen que la calculadora graficadora sea mucho más profesional y fácil de usar, especialmente para usuarios familiarizados con GeoGebra.
