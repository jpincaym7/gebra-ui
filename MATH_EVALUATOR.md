# Evaluador Matemático en Tiempo Real - Estilo GeoGebra

Este documento describe el sistema de evaluación matemática en tiempo real implementado en la calculadora graficadora, que funciona como en GeoGebra.

## 🎯 **Funcionalidades Implementadas**

### 1. **Evaluador Matemático Inteligente (MathEvaluator)**
- ✅ **Evaluación en tiempo real**: Muestra resultados instantáneamente mientras escribes
- ✅ **Detección de valores especiales**: Reconoce π, e, φ, √n, fracciones de π, etc.
- ✅ **Múltiples representaciones**: Exacta, fracción, decimal, científica
- ✅ **Detección automática**: No evalúa funciones (con variables x, y, t, θ)

### 2. **Calculadora Rápida (QuickCalculator)**
- ✅ **Área dedicada**: Panel colapsible en el sidebar
- ✅ **Operaciones rápidas**: Botones para π, e, √, sin, cos, etc.
- ✅ **Historial inteligente**: Guarda automáticamente cálculos válidos
- ✅ **Consejos integrados**: Tips de uso y sintaxis

### 3. **Integración con Funciones**
- ✅ **Evaluación contextual**: En expresiones cartesianas, polares e implícitas
- ✅ **Validación visual**: Diferencia entre errores y evaluaciones válidas
- ✅ **Diseño no intrusivo**: Solo aparece cuando es relevante

## 🧮 **Capacidades Matemáticas**

### **Aritmética Básica**
```
2+2 → 4
1/3 → 1/3 (0.333...)
22/7 → 22/7 (3.142857...)
```

### **Constantes Matemáticas**
```
pi → π (3.14159...)
e → e (2.71828...)
pi/2 → π/2 (1.5708...)
2*pi → 2π (6.28318...)
```

### **Funciones Trigonométricas**
```
sin(pi/2) → 1
cos(0) → 1
tan(pi/4) → 1
```

### **Raíces y Potencias**
```
sqrt(16) → 4
sqrt(2) → √2 (1.41421...)
2^10 → 1024
```

### **Valores Especiales Detectados**
- **Múltiplos de π**: `π`, `2π`, `π/2`, `3π/4`, etc.
- **Número e**: `e`, `2e`, `-e`
- **Golden ratio**: `φ = (1+√5)/2`
- **Raíces cuadradas**: `√2`, `√3`, `√5`, etc.
- **Fracciones simples**: `1/2`, `3/4`, `22/7`, etc.

## 🎨 **Diseño y UX**

### **Estados Visuales**
- 🟢 **Válido**: Fondo azul/verde con resultado claro
- 🔴 **Error**: Fondo rojo con mensaje de error
- 🟡 **Vacío**: No muestra nada si no hay expresión

### **Representaciones Múltiples**
```
Entrada: pi/4
┌─────────────────────────────────┐
│ ✅ Resultado:                   │
│ Exacto: π/4                     │
│ Decimal: 0.785398               │
│ ✨ Valor matemático especial    │
└─────────────────────────────────┘
```

### **Calculadora Rápida**
```
┌─────────────────────────────────┐
│ 🧮 Calculadora Rápida          │
│ ├─ Entrada: 2+2*3              │
│ ├─ Resultado: 8                │
│ ├─ Operaciones: [π][e][√][sin] │
│ └─ Historial: [2+2*3][pi/2]... │
└─────────────────────────────────┘
```

## 🔧 **Implementación Técnica**

### **Arquitectura del Evaluador**
```typescript
interface EvaluationResult {
  value: number | string;
  exact?: string;
  special?: string;     // Para valores como π, e, √2
  fraction?: string;
  decimal?: string;
  scientific?: string;
  isValid: boolean;
  type: 'number' | 'expression' | 'error';
}
```

### **Detección de Valores Especiales**
```typescript
const detectSpecialValues = (value: number): string | null => {
  // Múltiplos de π
  const piRatio = value / Math.PI;
  if (Math.abs(piRatio - Math.round(piRatio)) < tolerance) {
    return formatPiMultiple(Math.round(piRatio));
  }
  
  // Fracciones de π
  // Múltiplos de e
  // Golden ratio φ
  // Raíces cuadradas
  // ...
};
```

### **Conversión a Fracciones**
```typescript
const decimalToFraction = (decimal: number): string => {
  // Algoritmo mejorado de fracciones continuas
  // Con tolerancia inteligente y límites sensatos
  // Simplificación automática usando GCD
};
```

## 📊 **Ejemplos de Uso**

### **En Funciones**
1. **Crear nueva función**
2. **Escribir**: `2+3*4`
3. **Ver resultado**: `14` aparece automáticamente
4. **Cambiar a**: `pi/2`
5. **Ver resultado**: `π/2 (1.5708...)` con indicador especial

### **En Calculadora Rápida**
1. **Expandir** la calculadora rápida
2. **Escribir**: `sqrt(2) + sqrt(3)`
3. **Ver resultado**: `3.14626...` con múltiples representaciones
4. **Usar historial** para repetir cálculos

### **Casos de Uso Típicos**
- **Estudiantes**: Verificar cálculos rápidamente
- **Profesores**: Demostrar valores exactos vs decimales
- **Ingenieros**: Cálculos rápidos durante diseño de funciones
- **Matemáticos**: Reconocimiento automático de valores especiales

## 🎯 **Beneficios Clave**

### **Para Usuarios**
- **Feedback instantáneo**: No necesitas adivinar si la expresión es correcta
- **Aprendizaje visual**: Ves diferentes representaciones del mismo valor
- **Reconocimiento de patrones**: Detecta automáticamente valores matemáticos importantes
- **Flujo de trabajo natural**: Como escribir en GeoGebra

### **Para Educación**
- **Comprensión conceptual**: Diferencia entre valores exactos y aproximados
- **Reconocimiento de constantes**: Identifica π, e, φ automáticamente
- **Validación inmediata**: Errores detectados al instante
- **Múltiples representaciones**: Fracción, decimal, científica

## 🚀 **Próximas Mejoras**

1. **Evaluación simbólica**: Simplificación de expresiones algebraicas
2. **Más constantes**: τ, constantes físicas, etc.
3. **Unidades**: Conversión automática de unidades
4. **Gráficos de resultados**: Visualización de números complejos
5. **Exportar resultados**: Copiar en diferentes formatos

## 💡 **Comparación con GeoGebra**

| Característica | GeoGebra | Nuestra Implementación |
|----------------|----------|------------------------|
| Evaluación en tiempo real | ✅ | ✅ |
| Detección de π, e | ✅ | ✅ |
| Fracciones automáticas | ✅ | ✅ |
| Valores especiales | ✅ | ✅ |
| Múltiples representaciones | ✅ | ✅ |
| Integración con funciones | ✅ | ✅ |
| Calculadora independiente | ⚠️ | ✅ |
| Historial de cálculos | ⚠️ | ✅ |

Nuestro sistema ofrece una experiencia muy similar a GeoGebra, con algunas mejoras adicionales como la calculadora rápida dedicada y el historial inteligente.
