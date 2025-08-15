# 📊 Funciones Matemáticas Soportadas - GeoGebra UI

Esta aplicación ahora soporta una amplia gama de funciones matemáticas, similar a GeoGebra. Aquí tienes una guía completa de todas las funciones disponibles:

## 🔢 **Tipos de Ecuaciones Soportadas**

### 1. **Ecuaciones Explícitas** `y = f(x)`
```
Ejemplos:
- sin(x)
- x^2 + 2*x + 1
- ln(x) + cos(x)
- sqrt(x) * exp(-x)
```

### 2. **Ecuaciones Implícitas** `F(x,y) = 0`
```
Ejemplos:
- x^2 + y^2 - 1 = 0  (círculo)
- x^2 - y^2 - 1 = 0  (hipérbola)
- x^2 + y^2 - 2*x*y = 0
```

### 3. **Ecuaciones Paramétricas** `x(t), y(t)`
```
Ejemplos:
- x = t*cos(t), y = t*sin(t)  (espiral)
- x = cos(t), y = sin(t)      (círculo)
- x = t, y = t^2              (parábola)
```

### 4. **Ecuaciones Polares** `r(θ)`
```
Ejemplos:
- r = sin(2*θ)        (rosa de 4 pétalos)
- r = 1 + cos(θ)      (cardioide)
- r = θ               (espiral de Arquímedes)
```

---

## 🧮 **Funciones Trigonométricas**

### **Básicas**
- `sin(x)` - Seno
- `cos(x)` - Coseno  
- `tan(x)` - Tangente
- `asin(x)` / `arcsin(x)` - Arcoseno
- `acos(x)` / `arccos(x)` - Arcocoseno
- `atan(x)` / `arctan(x)` - Arcotangente
- `atan2(y,x)` - Arcotangente de dos argumentos

### **Recíprocas**
- `sec(x)` - Secante (1/cos(x))
- `csc(x)` - Cosecante (1/sin(x))
- `cot(x)` - Cotangente (1/tan(x))
- `asec(x)` / `arcsec(x)` - Arcosecante
- `acsc(x)` / `arccsc(x)` - Arcocosecante
- `acot(x)` / `arccot(x)` - Arcocotangente

### **Hiperbólicas**
- `sinh(x)` - Seno hiperbólico
- `cosh(x)` - Coseno hiperbólico
- `tanh(x)` - Tangente hiperbólica
- `asinh(x)` - Arcoseno hiperbólico
- `acosh(x)` - Arcocoseno hiperbólico
- `atanh(x)` - Arcotangente hiperbólica
- `sech(x)` - Secante hiperbólica
- `csch(x)` - Cosecante hiperbólica
- `coth(x)` - Cotangente hiperbólica

---

## 📈 **Funciones Exponenciales y Logarítmicas**

- `exp(x)` - Función exponencial (e^x)
- `ln(x)` - Logaritmo natural (base e)
- `log(x)` - Logaritmo base 10
- `sqrt(x)` - Raíz cuadrada
- `cbrt(x)` - Raíz cúbica
- `nthroot(n,x)` - Raíz n-ésima de x

---

## 🔢 **Funciones de Potencia**

- `x^2` - Potencia al cuadrado
- `x^n` - Potencia n-ésima
- `x**y` - Potencia (notación alternativa)

---

## 🧮 **Funciones Especiales**

### **Análisis**
- `abs(x)` - Valor absoluto
- `sign(x)` / `sgn(x)` - Función signo
- `max(a,b,c,...)` - Máximo
- `min(a,b,c,...)` - Mínimo

### **Redondeo**
- `floor(x)` - Parte entera (hacia abajo)
- `ceil(x)` - Parte entera (hacia arriba)
- `round(x)` - Redondeo al entero más cercano
- `trunc(x)` - Truncamiento

### **Avanzadas**
- `gamma(x)` - Función gamma
- `factorial(n)` - Factorial
- `n!` - Notación factorial
- `random()` - Número aleatorio entre 0 y 1

---

## 🎲 **Combinatoria**

- `nCr(n,r)` - Combinaciones (n choose r)
- `nPr(n,r)` - Permutaciones
- `gcd(a,b)` - Máximo común divisor
- `lcm(a,b)` - Mínimo común múltiplo

---

## 🔄 **Operaciones Modulares**

- `mod(x,y)` - Módulo
- `x mod y` - Notación alternativa de módulo

---

## 📐 **Conversiones Angulares**

- `deg(x)` - Radianes a grados
- `rad(x)` - Grados a radianes

---

## 🎯 **Constantes Matemáticas**

- `π` / `pi` - Pi (3.14159...)
- `e` - Número de Euler (2.71828...)
- `∞` / `infinity` - Infinito

---

## ⚡ **Características Especiales**

### **Multiplicación Implícita**
```
2x        → 2*x
x(y+1)    → x*(y+1)
sin(x)cos(x) → sin(x)*cos(x)
```

### **Símbolos Especiales**
```
√x        → sqrt(x)
√(x+1)    → sqrt(x+1)
x²        → x^2
θ         → theta (para ecuaciones polares)
```

### **Detección Automática de Tipo**
La aplicación detecta automáticamente el tipo de ecuación:
- **Explícita:** Contiene solo x
- **Implícita:** Contiene x e y
- **Paramétrica:** Contiene t (parámetro)
- **Polar:** Contiene θ o theta

---

## 💡 **Ejemplos Prácticos**

### **Funciones Básicas**
```
y = x^2
y = sin(x) + cos(x)
y = ln(x) * exp(-x)
y = sqrt(x^2 + 1)
```

### **Funciones Trigonométricas Avanzadas**
```
y = sec(x) + csc(x)
y = sinh(x) * cosh(x)
y = atan2(sin(x), cos(x))
```

### **Ecuaciones Implícitas**
```
x^2 + y^2 = 4        (círculo radio 2)
x^2 - y^2 = 1        (hipérbola)
x^3 + y^3 = 3*x*y    (folium de Descartes)
```

### **Ecuaciones Paramétricas**
```
x = cos(t), y = sin(t)           (círculo)
x = t*cos(t), y = t*sin(t)       (espiral)
x = cos(3*t), y = sin(2*t)       (curva de Lissajous)
```

### **Ecuaciones Polares**
```
r = sin(3*θ)                     (rosa de 3 pétalos)
r = 1 + cos(θ)                   (cardioide)
r = exp(θ/10)                    (espiral logarítmica)
```

### **Con Parámetros**
```
y = a*sin(b*x + c)               (onda sinusoidal)
x^2/a^2 + y^2/b^2 = 1           (elipse)
r = a + b*cos(θ)                 (limacón)
```

---

## 🚀 **Notas de Rendimiento**

- **Ecuaciones explícitas:** Máximo rendimiento, 2000 puntos
- **Ecuaciones paramétricas y polares:** Alto rendimiento, 1000 puntos
- **Ecuaciones implícitas:** Rendimiento moderado, método numérico

La aplicación maneja automáticamente discontinuidades y valores indefinidos para una graficación suave y precisa.

---

¡Ahora puedes crear gráficos tan complejos como en GeoGebra! 🎉
