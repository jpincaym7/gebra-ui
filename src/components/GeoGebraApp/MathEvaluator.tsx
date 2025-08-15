'use client';
import React, { useMemo } from 'react';
import { create, all } from 'mathjs';

const math = create(all, { number: 'number' });

interface MathEvaluatorProps {
  expression: string;
  onResultChange?: (result: EvaluationResult | null) => void;
}

interface EvaluationResult {
  value: number | string;
  exact?: string;
  special?: string;
  fraction?: string;
  decimal?: string;
  scientific?: string;
  isValid: boolean;
  type: 'number' | 'expression' | 'error';
}

// Función para convertir decimal a fracción mejorada
const decimalToFraction = (decimal: number): string => {
  if (!isFinite(decimal) || isNaN(decimal)) return '';
  
  // Casos especiales
  if (decimal === 0) return '0';
  if (decimal === 1) return '1';
  if (decimal === -1) return '-1';
  
  const tolerance = 1.0E-9;
  const maxDenominator = 1000;
  
  let bestNumerator = Math.round(decimal);
  let bestDenominator = 1;
  let bestError = Math.abs(decimal - bestNumerator);
  
  for (let denominator = 2; denominator <= maxDenominator; denominator++) {
    const numerator = Math.round(decimal * denominator);
    const error = Math.abs(decimal - numerator / denominator);
    
    if (error < bestError && error < tolerance) {
      bestNumerator = numerator;
      bestDenominator = denominator;
      bestError = error;
    }
    
    if (error < tolerance * tolerance) break;
  }
  
  if (bestDenominator === 1) return bestNumerator.toString();
  if (bestNumerator === 0) return '0';
  
  // Simplificar la fracción
  const gcd = (a: number, b: number): number => {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b !== 0) {
      [a, b] = [b, a % b];
    }
    return a;
  };
  
  const divisor = gcd(Math.abs(bestNumerator), bestDenominator);
  const num = bestNumerator / divisor;
  const den = bestDenominator / divisor;
  
  if (den === 1) return num.toString();
  return `${num}/${den}`;
};

// Función para detectar múltiplos de π, e, etc.
const detectSpecialValues = (value: number, originalExpression: string): string | null => {
  const tolerance = 1e-10;
  
  // No detectar valores especiales para números simples enteros del 0 al 100
  if (Number.isInteger(value) && value >= 0 && value <= 100) {
    return null;
  }
  
  // No detectar valores especiales para decimales simples con pocas cifras
  if (Math.abs(value) < 100 && value.toString().split('.')[1]?.length <= 3) {
    return null;
  }
  
  // Solo detectar valores especiales si la expresión original contiene funciones o constantes
  const hasSpecialFunctions = /sin|cos|tan|ln|log|sqrt|pi|e|φ|tau/.test(originalExpression.toLowerCase());
  if (!hasSpecialFunctions) {
    return null;
  }
  
  // Múltiplos de π
  const piRatio = value / Math.PI;
  if (Math.abs(piRatio - Math.round(piRatio)) < tolerance) {
    const multiplier = Math.round(piRatio);
    if (multiplier === 0) return '0';
    if (multiplier === 1) return 'π';
    if (multiplier === -1) return '-π';
    return `${multiplier}π`;
  }
  
  // Fracciones de π
  for (let den = 2; den <= 12; den++) {
    for (let num = 1; num < den * 4; num++) {
      if (Math.abs(value - (num * Math.PI / den)) < tolerance) {
        if (num === 1) return `π/${den}`;
        return `${num}π/${den}`;
      }
      if (Math.abs(value + (num * Math.PI / den)) < tolerance) {
        if (num === 1) return `-π/${den}`;
        return `-${num}π/${den}`;
      }
    }
  }
  
  // Múltiplos de e
  const eRatio = value / Math.E;
  if (Math.abs(eRatio - Math.round(eRatio)) < tolerance) {
    const multiplier = Math.round(eRatio);
    if (multiplier === 1) return 'e';
    if (multiplier === -1) return '-e';
    if (multiplier !== 0) return `${multiplier}e`;
  }
  
  return null;
};

// Función para evaluar expresiones matemáticas
const evaluateExpression = (expr: string): EvaluationResult => {
  if (!expr.trim()) {
    return {
      value: '',
      isValid: false,
      type: 'expression'
    };
  }

  try {
    // Crear scope con constantes matemáticas
    const scope = {
      pi: Math.PI,
      e: Math.E,
      φ: (1 + Math.sqrt(5)) / 2, // Golden ratio
      τ: 2 * Math.PI // Tau
    };

    // Evaluar con mathjs
    const result = math.evaluate(expr, scope);
    
    if (typeof result === 'number') {
      const value = result;
      const isInteger = Number.isInteger(value);
      const isSimple = Math.abs(value) < 1e10 && Math.abs(value) > 1e-10;
      
      let exact = '';
      let fraction = '';
      let decimal = '';
      let scientific = '';
      let special = '';

      // Detectar valores especiales primero
      const specialValue = detectSpecialValues(value, expr);
      if (specialValue) {
        special = specialValue;
        exact = specialValue;
      }

      // Formatear según el tipo de resultado
      if (!special) {
        if (isInteger && Math.abs(value) < 1e6) {
          exact = value.toString();
          decimal = value.toString();
        } else if (isSimple) {
          decimal = value.toPrecision(8).replace(/\.?0+$/, '');
          fraction = decimalToFraction(value);
          
          // Verificar si es una fracción simple
          if (fraction && fraction.includes('/')) {
            const parts = fraction.split('/');
            const num = parseInt(parts[0]);
            const den = parseInt(parts[1]);
            if (den <= 100 && Math.abs(num/den - value) < 1e-10) {
              exact = fraction;
            } else {
              exact = decimal;
            }
          } else {
            exact = decimal;
          }
        } else {
          scientific = value.toExponential(3);
          decimal = value.toString();
          exact = scientific;
        }
      }

      return {
        value,
        exact,
        special,
        fraction: fraction && fraction !== exact ? fraction : undefined,
        decimal: decimal !== exact ? decimal : undefined,
        scientific: scientific && scientific !== exact ? scientific : undefined,
        isValid: true,
        type: 'number'
      };
    } else {
      // Resultado simbólico o no numérico
      return {
        value: result.toString(),
        exact: result.toString(),
        isValid: true,
        type: 'expression'
      };
    }
  } catch (error) {
    return {
      value: `Error: ${error instanceof Error ? error.message : 'Expresión inválida'}`,
      isValid: false,
      type: 'error'
    };
  }
};

export const MathEvaluator: React.FC<MathEvaluatorProps> = ({
  expression,
  onResultChange
}) => {
  const result = useMemo(() => {
    const evaluation = evaluateExpression(expression);
    if (onResultChange) {
      onResultChange(evaluation);
    }
    return evaluation;
  }, [expression, onResultChange]);

  // No mostrar nada si la expresión está vacía
  if (!expression.trim()) {
    return null;
  }

  // No mostrar para expresiones que claramente son funciones (contienen variables)
  if (expression.includes('x') || expression.includes('y') || expression.includes('t') || 
      expression.includes('theta') || expression.includes('θ')) {
    return null;
  }

  if (!result.isValid) {
    return null;
  }

  return (
    <div className="text-lg font-mono text-gray-800 font-medium">
      = {result.exact}
    </div>
  );
};

export default MathEvaluator;
