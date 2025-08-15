import { useCallback, useEffect, useState } from 'react';
import { FunctionType, ParameterType, PlotDataType, ZoomState } from './types';
import { 
  evaluateExpression, 
  evaluateParametricEquations, 
  evaluatePolarEquation, 
  evaluateImplicitEquation
} from './mathUtils';

export const usePlotData = (
  functions: FunctionType[], 
  parameters: ParameterType[], 
  zoom: ZoomState
) => {
  const [plotData, setPlotData] = useState<PlotDataType[]>([]);

  const generateExplicitPlot = useCallback((func: FunctionType, paramValues: Record<string, number>) => {
    const xValues: (number | null)[] = [];
    const yValues: (number | null)[] = [];
    const step = (zoom.x[1] - zoom.x[0]) / 1000; // Good resolution
    
    let hasValidPoint = false;
    
    for (let x = zoom.x[0]; x <= zoom.x[1]; x += step) {
      const y = evaluateExpression(func.expression, x, paramValues);
      
      if (y !== null && isFinite(y) && !isNaN(y) && Math.abs(y) < 1e12) {
        xValues.push(x);
        yValues.push(y);
        hasValidPoint = true;
      } else {
        // Add break in line for discontinuities
        if (hasValidPoint && xValues.length > 0) {
          xValues.push(null);
          yValues.push(null);
        }
      }
    }
    
    return {
      x: xValues,
      y: yValues,
      type: 'scatter' as const,
      mode: 'lines' as const,
      name: func.label,
      line: { 
        color: func.color,
        width: func.lineWidth || 2
      },
      connectgaps: false,
      hovertemplate: `<b>${func.label}</b><br>x: %{x:.4f}<br>y: %{y:.4f}<extra></extra>`
    };
  }, [zoom]);

  const generateImplicitPlot = useCallback((func: FunctionType, paramValues: Record<string, number>) => {
    const xValues: number[] = [];
    const yValues: number[] = [];
    const step = (zoom.x[1] - zoom.x[0]) / 200; // Reasonable resolution for implicit
    
    // Parse implicit equation (handle = sign)
    let expression = func.expression;
    if (expression.includes('=')) {
      const parts = expression.split('=');
      if (parts.length === 2) {
        const left = parts[0].trim();
        const right = parts[1].trim();
        if (right === '0' || right === '') {
          expression = left;
        } else {
          expression = `(${left}) - (${right})`;
        }
      }
    }
    
    for (let x = zoom.x[0]; x <= zoom.x[1]; x += step) {
      const solutions = evaluateImplicitEquation(
        expression, 
        x, 
        paramValues, 
        [zoom.y[0], zoom.y[1]], 
        100
      );
      
      solutions.forEach(y => {
        if (isFinite(y) && !isNaN(y)) {
          xValues.push(x);
          yValues.push(y);
        }
      });
    }
    
    return {
      x: xValues,
      y: yValues,
      type: 'scatter' as const,
      mode: 'markers' as const,
      name: func.label,
      marker: { 
        color: func.color,
        size: 1.5
      },
      connectgaps: false,
      hovertemplate: `<b>${func.label}</b><br>x: %{x:.4f}<br>y: %{y:.4f}<extra></extra>`
    };
  }, [zoom]);

  const generateParametricPlot = useCallback((func: FunctionType, paramValues: Record<string, number>) => {
    const xValues: (number | null)[] = [];
    const yValues: (number | null)[] = [];
    
    // Parse parametric expressions
    let xExpr = 't';
    let yExpr = 't';
    
    if (func.expression.includes(',')) {
      const parts = func.expression.split(',');
      if (parts.length >= 2) {
        xExpr = parts[0].replace(/^x\s*=\s*/, '').trim();
        yExpr = parts[1].replace(/^y\s*=\s*/, '').trim();
      }
    } else {
      // Single expression assumed to be x parameter
      xExpr = func.expression.replace(/^x\s*=\s*/, '').trim();
      yExpr = 't'; // Default
    }
    
    const tRange = 6 * Math.PI; // Extended range for better coverage
    const steps = 1000;
    const tStep = (2 * tRange) / steps;
    
    for (let i = 0; i <= steps; i++) {
      const t = -tRange + i * tStep;
      const point = evaluateParametricEquations(xExpr, yExpr, t, paramValues);
      
      if (point && isFinite(point.x) && isFinite(point.y) && !isNaN(point.x) && !isNaN(point.y)) {
        xValues.push(point.x);
        yValues.push(point.y);
      } else {
        // Add discontinuity marker
        if (xValues.length > 0 && xValues[xValues.length - 1] !== null) {
          xValues.push(null);
          yValues.push(null);
        }
      }
    }
    
    return {
      x: xValues,
      y: yValues,
      type: 'scatter' as const,
      mode: 'lines' as const,
      name: func.label,
      line: { 
        color: func.color,
        width: func.lineWidth || 2
      },
      connectgaps: false,
      hovertemplate: `<b>${func.label}</b><br>x: %{x:.4f}<br>y: %{y:.4f}<extra></extra>`
    };
  }, []);

  const generatePolarPlot = useCallback((func: FunctionType, paramValues: Record<string, number>) => {
    const xValues: (number | null)[] = [];
    const yValues: (number | null)[] = [];
    
    // Extract r expression
    const rExpr = func.expression.replace(/^r\s*=\s*/, '').trim();
    
    const thetaRange = 6 * Math.PI; // Extended range for multiple revolutions
    const steps = 1000;
    const thetaStep = thetaRange / steps;
    
    for (let i = 0; i <= steps; i++) {
      const theta = i * thetaStep;
      const point = evaluatePolarEquation(rExpr, theta, paramValues);
      
      if (point && isFinite(point.x) && isFinite(point.y) && !isNaN(point.x) && !isNaN(point.y)) {
        xValues.push(point.x);
        yValues.push(point.y);
      } else {
        // Add discontinuity marker
        if (xValues.length > 0 && xValues[xValues.length - 1] !== null) {
          xValues.push(null);
          yValues.push(null);
        }
      }
    }
    
    return {
      x: xValues,
      y: yValues,
      type: 'scatter' as const,
      mode: 'lines' as const,
      name: func.label,
      line: { 
        color: func.color,
        width: func.lineWidth || 2
      },
      connectgaps: false,
      hovertemplate: `<b>${func.label}</b><br>x: %{x:.4f}<br>y: %{y:.4f}<extra></extra>`
    };
  }, []);

  const generateConstantPlot = useCallback((func: FunctionType, paramValues: Record<string, number>) => {
    // For constant values like factorial(5), nCr(10,3), etc.
    const value = evaluateExpression(func.expression, 1, paramValues); // Use x=1 as dummy
    
    if (value !== null && isFinite(value)) {
      return {
        x: [zoom.x[0], zoom.x[1]],
        y: [value, value],
        type: 'scatter' as const,
        mode: 'lines' as const,
        name: `${func.label} = ${value}`,
        line: { 
          color: func.color,
          width: func.lineWidth || 2,
          dash: 'dash'
        },
        connectgaps: false,
        hovertemplate: `<b>${func.label}</b><br>Valor constante: ${value}<extra></extra>`
      };
    }
    
    return {
      x: [],
      y: [],
      type: 'scatter' as const,
      mode: 'lines' as const,
      name: func.label + ' (no válido)',
      line: { color: func.color, width: 1 },
      connectgaps: false,
      hovertemplate: `<b>${func.label}</b> - No se puede evaluar<extra></extra>`
    };
  }, [zoom.x]);

  const detectExpressionType = useCallback((expression: string) => {
    // More robust detection
    const expr = expression.toLowerCase().trim();
    
    // Check for polar (r= or contains θ/theta)
    if (expr.includes('θ') || expr.includes('theta') || expr.startsWith('r=') || expr.startsWith('r =')) {
      return 'polar';
    }
    
    // Check for parametric (x=...y=... or contains t but not tan/atan/etc)
    if ((expr.includes('x=') && expr.includes('y=')) || 
        (expr.includes('t') && !expr.includes('tan') && !expr.includes('atan') && !expr.includes('sqrt') && !expr.includes('atanh'))) {
      return 'parametric';
    }
    
    // Check for implicit (contains both x and y)
    if (expr.includes('x') && expr.includes('y')) {
      return 'implicit';
    }
    
    // Check for constants (no variables)
    if (!expr.includes('x') && !expr.includes('y') && !expr.includes('t') && !expr.includes('θ') && !expr.includes('theta')) {
      return 'constant';
    }
    
    // Default to explicit
    return 'explicit';
  }, []);

  const generatePlotData = useCallback(() => {
    const paramValues: Record<string, number> = parameters.reduce((acc, param) => {
      acc[param.name] = param.value;
      return acc;
    }, {} as Record<string, number>);

    const newPlotData: PlotDataType[] = functions
      .filter(func => func.visible && func.expression.trim())
      .map(func => {
        const equationType = detectExpressionType(func.expression);
        
        try {
          switch (equationType) {
            case 'implicit':
              return generateImplicitPlot(func, paramValues);
            case 'parametric':
              return generateParametricPlot(func, paramValues);
            case 'polar':
              return generatePolarPlot(func, paramValues);
            case 'constant':
              return generateConstantPlot(func, paramValues);
            case 'explicit':
            default:
              return generateExplicitPlot(func, paramValues);
          }
        } catch (error) {
          console.warn(`Error plotting function ${func.label}:`, error);
          // Return empty plot data if there's an error
          return {
            x: [],
            y: [],
            type: 'scatter' as const,
            mode: 'lines' as const,
            name: func.label + ' (error)',
            line: { color: func.color, width: 1 },
            connectgaps: false,
            hovertemplate: `<b>${func.label}</b> - Error: ${error}<extra></extra>`
          };
        }
      });
    
    setPlotData(newPlotData);
  }, [functions, parameters, generateExplicitPlot, generateImplicitPlot, generateParametricPlot, generatePolarPlot, generateConstantPlot, detectExpressionType]);

  useEffect(() => {
    generatePlotData();
  }, [generatePlotData]);

  return plotData;
};
