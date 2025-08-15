# 📊 GebraUI - Manual Completo del Proyecto

## 🎯 **¿Qué es GebraUI?**

GebraUI es una **calculadora gráfica avanzada** inspirada en GeoGebra, construida con tecnologías web modernas. Es una herramienta matemática completa que combina:

- **Graficación de funciones** (cartesianas, paramétricas, polares, implícitas)
- **Herramientas geométricas** (puntos, rectas, círculos, perpendiculares, etc.)
- **Interfaz intuitiva** estilo GeoGebra
- **Cálculos matemáticos** en tiempo real

---

## 🏗️ **Arquitectura del Proyecto**

### **Stack Tecnológico**
```
Frontend: Next.js 15 + React 19 + TypeScript
Estilos: TailwindCSS 4
Gráficos: Plotly.js + React-Plotly.js
Matemáticas: MathJS
UI Components: Lucide React (iconos)
Desarrollo: Turbopack (para velocidad)
```

### **Estructura de Directorios**
```
gebra-ui/
├── src/
│   ├── app/                     # App Router de Next.js
│   │   ├── page.tsx            # Página principal
│   │   ├── layout.tsx          # Layout base
│   │   └── globals.css         # Estilos globales
│   │
│   ├── components/
│   │   ├── GeoGebraApp/        # 🎯 COMPONENTE PRINCIPAL
│   │   │   ├── index.tsx       # Componente raíz
│   │   │   ├── types.ts        # Definiciones TypeScript
│   │   │   ├── constants.ts    # Constantes y configuraciones
│   │   │   │
│   │   │   ├── Header.tsx      # Barra superior con herramientas
│   │   │   ├── Sidebar.tsx     # Panel lateral (funciones + geometría)
│   │   │   ├── PlotArea.tsx    # Área de gráfico principal
│   │   │   │
│   │   │   ├── FunctionsPanel.tsx      # Panel de funciones matemáticas
│   │   │   ├── GeometryPanel.tsx       # Panel de objetos geométricos
│   │   │   ├── GeometryToolbar.tsx     # Barra de herramientas geométricas
│   │   │   │
│   │   │   ├── IntegratedKeyboardPanel.tsx  # Teclado virtual matemático
│   │   │   ├── MathEvaluator.tsx            # Evaluador de expresiones
│   │   │   ├── QuickCalculator.tsx          # Calculadora rápida
│   │   │   │
│   │   │   ├── useGeoGebraState.ts    # Hook principal de estado
│   │   │   ├── useGeometry.ts         # Hook de geometría
│   │   │   ├── GeometryEngine.ts      # Motor de cálculos geométricos
│   │   │   │
│   │   │   └── mathUtils.ts           # Utilidades matemáticas
│   │   │
│   │   └── heroUI/             # Componentes de landing (no usado actualmente)
│   │
│   └── lib/
│       └── utils.ts            # Utilidades generales
│
├── public/                     # Archivos estáticos
├── package.json               # Dependencias y scripts
├── next.config.ts            # Configuración de Next.js
├── tailwind.config.ts        # Configuración de Tailwind
└── tsconfig.json            # Configuración de TypeScript
```

---

## 🧩 **Componentes Principales**

### **1. 🎛️ Header.tsx**
**Función**: Barra superior con herramientas de navegación y configuración

**Características**:
- Logo y título de la aplicación
- Herramientas de zoom (acercar, alejar, ajustar vista)
- Herramientas de navegación (mover, zoom por área)
- Configuraciones (cuadrícula, tooltips)
- Diseño responsivo y accesible

### **2. 📁 Sidebar.tsx**
**Función**: Panel lateral con pestañas para funciones y geometría

**Características**:
- **Pestaña "Funciones"**: Gestión de funciones matemáticas
- **Pestaña "Geometría"**: Herramientas y objetos geométricos
- Navegación por pestañas
- Scroll vertical para contenido extenso

### **3. 📊 PlotArea.tsx**
**Función**: Área principal de gráfico donde se visualiza todo

**Características**:
- Renderizado con Plotly.js
- Soporte para múltiples tipos de funciones
- Renderizado de objetos geométricos
- Interactividad (zoom, pan, clic)
- Grid/cuadrícula configurable
- Información de estado en tiempo real

### **4. 📈 FunctionsPanel.tsx**
**Función**: Panel para crear y gestionar funciones matemáticas

**Tipos de funciones soportadas**:
- **Cartesianas**: `y = f(x)` (ej: `x^2 + 2*x + 1`)
- **Paramétricas**: `x(t), y(t)` (ej: `cos(t), sin(t)`)
- **Polares**: `r = f(θ)` (ej: `1 + 0.5*cos(5*theta)`)
- **Implícitas**: `F(x,y) = 0` (ej: `x^2 + y^2 - 4`)

**Características**:
- Detección automática del tipo de función
- Editor con formato matemático visual
- Validación en tiempo real
- Colores y estilos personalizables
- Evaluador matemático instantáneo

### **5. 📐 GeometryPanel.tsx**
**Función**: Panel para gestionar objetos geométricos creados

**Características**:
- Lista de todos los objetos geométricos
- Propiedades editables (color, etiqueta, visibilidad)
- Información descriptiva de cada objeto
- Eliminación con confirmación
- Gestión de dependencias

### **6. 🔧 GeometryToolbar.tsx**
**Función**: Barra de herramientas geométricas

**Herramientas disponibles**:
- **Seleccionar**: Para mover y seleccionar objetos
- **Punto**: Crear puntos en el plano
- **Recta**: Crear rectas infinitas por dos puntos
- **Segmento**: Crear segmentos entre dos puntos
- **Rayo**: Crear rayos desde un punto
- **Perpendicular**: Crear rectas perpendiculares
- **Paralela**: Crear rectas paralelas
- **Círculo**: Crear círculos por centro y punto
- **Punto Medio**: Crear puntos medios

### **7. ⌨️ IntegratedKeyboardPanel.tsx**
**Función**: Teclado virtual matemático

**Características**:
- Múltiples pestañas (números, funciones, letras, símbolos)
- Símbolos matemáticos especializados
- Funciones trigonométricas y logarítmicas
- Constantes matemáticas (π, e, etc.)
- Letras griegas y operadores especiales

---

## 🧮 **Motores de Cálculo**

### **1. 🔢 MathJS Engine**
**Uso**: Evaluación de expresiones matemáticas
- Parsing de funciones complejas
- Cálculo de valores numéricos
- Soporte para constantes (pi, e)
- Validación de sintaxis

### **2. 📐 GeometryEngine.ts**
**Uso**: Cálculos geométricos avanzados

**Funcionalidades**:
- Creación de objetos geométricos
- Cálculo de perpendiculares y paralelas
- Gestión de dependencias entre objetos
- Detección de intersecciones
- Actualización automática cuando se mueven puntos

### **3. 📊 Plotly.js Integration**
**Uso**: Renderizado de gráficos

**Características**:
- Trazas de funciones matemáticas
- Objetos geométricos como trazas
- Interactividad (zoom, pan, hover)
- Múltiples tipos de gráficos
- Optimización de performance

---

## 🎯 **Flujos de Trabajo**

### **A. Creación de Funciones Matemáticas**
```
1. Usuario selecciona pestaña "Funciones"
2. Hace clic en "+" para agregar función
3. Escribe expresión matemática
4. Sistema detecta tipo automáticamente
5. Validación en tiempo real
6. Renderizado inmediato en PlotArea
7. Opciones de personalización disponibles
```

### **B. Construcción Geométrica**
```
1. Usuario selecciona pestaña "Geometría"
2. Elige herramienta (ej: "Recta")
3. Sistema muestra instrucciones
4. Usuario hace clics según instrucciones
5. GeometryEngine calcula objeto
6. Objeto se renderiza en PlotArea
7. Propiedades editables en panel
```

### **C. Interacción con Gráfico**
```
1. Usuario interactúa con PlotArea
2. Eventos capturados (clic, drag, zoom)
3. Estado actualizado en hooks
4. Re-renderizado automático
5. Feedback visual inmediato
```

---

## 🔄 **Gestión de Estado**

### **useGeoGebraState.ts**
**Responsabilidades**:
- Estado de funciones matemáticas
- Configuraciones de visualización
- Zoom y navegación
- Herramientas seleccionadas
- Teclado virtual

### **useGeometry.ts**
**Responsabilidades**:
- Objetos geométricos
- Herramientas geométricas activas
- Procesos de construcción paso a paso
- Interacciones con el plano

### **Comunicación entre hooks**:
```
useGeoGebraState ←→ useGeometry
        ↓              ↓
    FunctionsPanel   GeometryPanel
        ↓              ↓
         PlotArea (renderiza ambos)
```

---

## 🎨 **Sistema de Diseño**

### **Colores Principales**
```css
Azul (Funciones): #2563eb
Púrpura (Geometría): #7c3aed
Verde (Estados OK): #059669
Rojo (Errores): #dc2626
Gris (Neutro): #6b7280
```

### **Tipografía**
```css
Principal: Inter, system-ui, sans-serif
Matemática: Cambria Math, STIXGeneral, Computer Modern
Código: JetBrains Mono, Fira Code, Monaco
```

### **Componentes UI**
- Botones con estados hover/active
- Tooltips informativos
- Paneles con bordes suaves
- Iconos de Lucide React
- Grid system con Tailwind

---

## 🔧 **Características Técnicas**

### **Performance**
- **Lazy loading** de Plotly.js
- **Memoización** con React.memo y useMemo
- **Throttling** de actualizaciones
- **Optimización** de re-renders

### **Accesibilidad**
- **Atajos de teclado** estilo GeoGebra
- **ARIA labels** en componentes
- **Focus management** adecuado
- **Contraste** de colores apropiado

### **Responsive Design**
- **Mobile-first** approach
- **Breakpoints** de Tailwind
- **Flexible layouts** con CSS Grid/Flexbox
- **Touch-friendly** para dispositivos móviles

---

## 🚀 **Cómo Ejecutar el Proyecto**

### **Instalación**
```bash
# Clonar repositorio
git clone [repo-url]
cd gebra-ui

# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Abrir en navegador
http://localhost:3000
```

### **Scripts Disponibles**
```bash
npm run dev      # Desarrollo con Turbopack
npm run build    # Build de producción
npm run start    # Servidor de producción
npm run lint     # Linting con ESLint
```

---

## 🎯 **Casos de Uso**

### **Educación**
- Enseñanza de funciones matemáticas
- Geometría analítica y sintética
- Visualización de conceptos abstractos
- Exploración matemática interactiva

### **Profesional**
- Análisis de datos con gráficos
- Diseño técnico con herramientas geométricas
- Cálculos matemáticos complejos
- Presentaciones matemáticas

### **Personal**
- Resolver problemas matemáticos
- Verificar cálculos
- Explorar matemáticas por curiosidad
- Aprender conceptos nuevos

---

## 🔮 **Características Avanzadas**

### **Sistema de Dependencias**
Los objetos geométricos mantienen relaciones automáticas:
```
Punto A → Punto B → Recta AB → Punto C → Perpendicular a AB por C
```
Si mueves el Punto A, todos los objetos dependientes se actualizan automáticamente.

### **Evaluación Matemática en Tiempo Real**
```typescript
Input: "2*x^2 + 3*x - 1"
↓
MathJS parsing
↓
Validación sintáctica
↓
Evaluación numérica
↓
Renderizado gráfico
↓
Feedback visual instantáneo
```

### **Construcciones Geométricas Inteligentes**
- Detección automática de objetos cercanos
- Snap-to-point para precisión
- Construcciones paso a paso guiadas
- Validación geométrica automática

---

## 🎉 **Resumen**

GebraUI es una **herramienta matemática completa** que combina:

✅ **Graficación avanzada** de múltiples tipos de funciones  
✅ **Herramientas geométricas** precisas y profesionales  
✅ **Interfaz intuitiva** inspirada en GeoGebra  
✅ **Tecnología moderna** (Next.js, React, TypeScript)  
✅ **Performance optimizada** para uso fluido  
✅ **Diseño responsive** para cualquier dispositivo  

Es perfecta para **estudiantes, profesores, ingenieros** y cualquier persona que necesite herramientas matemáticas visuales y precisas. 🚀📊📐
