// Mathematical utilities for GeoGebra App

/**
 * Custom implementations for mathematical functions not available in Math object
 */
const customMathFunctions = {
  sec: (x: number): number => 1 / Math.cos(x),
  csc: (x: number): number => 1 / Math.sin(x),
  cot: (x: number): number => 1 / Math.tan(x),
  asec: (x: number): number => Math.acos(1 / x),
  acsc: (x: number): number => Math.asin(1 / x),
  acot: (x: number): number => Math.atan(1 / x),
  sinh: (x: number): number => Math.sinh(x),
  cosh: (x: number): number => Math.cosh(x),
  tanh: (x: number): number => Math.tanh(x),
  asinh: (x: number): number => Math.asinh(x),
  acosh: (x: number): number => Math.acosh(x),
  atanh: (x: number): number => Math.atanh(x),
  sech: (x: number): number => 1 / Math.cosh(x),
  csch: (x: number): number => 1 / Math.sinh(x),
  coth: (x: number): number => 1 / Math.tanh(x),
  deg: (x: number): number => x * (180 / Math.PI),
  rad: (x: number): number => x * (Math.PI / 180),
  sgn: (x: number): number => Math.sign(x),
  gamma: (x: number): number => {
    // Simplified gamma function approximation
    if (x < 0.5) return Math.PI / (Math.sin(Math.PI * x) * customMathFunctions.gamma(1 - x));
    x -= 1;
    let a = 0.99999999999980993;
    const coef = [676.5203681218851, -1259.1392167224028, 771.32342877765313, 
                  -176.61502916214059, 12.507343278686905, -0.13857109526572012, 
                  9.9843695780195716e-6, 1.5056327351493116e-7];
    for (let i = 0; i < coef.length; i++) {
      a += coef[i] / (x + i + 1);
    }
    const t = x + coef.length - 0.5;
    return Math.sqrt(2 * Math.PI) * Math.pow(t, x + 0.5) * Math.exp(-t) * a;
  },
  factorial: (n: number): number => {
    if (n < 0 || !Number.isInteger(n)) return NaN;
    if (n === 0 || n === 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) {
      result *= i;
    }
    return result;
  },
  nPr: (n: number, r: number): number => {
    if (r > n || r < 0) return 0;
    return customMathFunctions.factorial(n) / customMathFunctions.factorial(n - r);
  },
  nCr: (n: number, r: number): number => {
    if (r > n || r < 0) return 0;
    return customMathFunctions.factorial(n) / (customMathFunctions.factorial(r) * customMathFunctions.factorial(n - r));
  },
  gcd: (a: number, b: number): number => {
    a = Math.abs(Math.floor(a));
    b = Math.abs(Math.floor(b));
    while (b !== 0) {
      const temp = b;
      b = a % b;
      a = temp;
    }
    return a;
  },
  lcm: (a: number, b: number): number => {
    return Math.abs(a * b) / customMathFunctions.gcd(a, b);
  }
};

/**
 * Processes mathematical expression to replace GeoGebra syntax with JavaScript-compatible syntax
 * @param expr - Mathematical expression to process
 * @param paramValues - Object containing parameter values
 * @returns Processed expression string
 */
const processExpression = (expr: string, paramValues: Record<string, number> = {}): string => {
  let processedExpr = expr;

  // Replace parameters (a, b, c, etc.)
  Object.keys(paramValues).forEach(param => {
    const regex = new RegExp(`\\b${param}\\b`, 'g');
    processedExpr = processedExpr.replace(regex, paramValues[param].toString());
  });

  // Replace constants
  processedExpr = processedExpr.replace(/π|pi/gi, `(${Math.PI})`);
  processedExpr = processedExpr.replace(/\be\b/g, `(${Math.E})`);
  processedExpr = processedExpr.replace(/∞|infinity/gi, 'Infinity');

  // Replace powers - handle various formats
  processedExpr = processedExpr.replace(/([a-zA-Z0-9_.()]+)\^([a-zA-Z0-9_.()]+)/g, 'Math.pow($1,$2)');
  processedExpr = processedExpr.replace(/([a-zA-Z0-9_.()]+)\*\*([a-zA-Z0-9_.()]+)/g, 'Math.pow($1,$2)');

  // Replace square root variants
  processedExpr = processedExpr.replace(/√\(([^)]+)\)/g, 'Math.sqrt($1)');
  processedExpr = processedExpr.replace(/√([a-zA-Z0-9_.()]+)/g, 'Math.sqrt($1)');

  // Basic trigonometric functions
  processedExpr = processedExpr
    .replace(/\bsin\(/g, 'Math.sin(')
    .replace(/\bcos\(/g, 'Math.cos(')
    .replace(/\btan\(/g, 'Math.tan(')
    .replace(/\basin\(/g, 'Math.asin(')
    .replace(/\bacos\(/g, 'Math.acos(')
    .replace(/\batan\(/g, 'Math.atan(')
    .replace(/\batan2\(/g, 'Math.atan2(')
    .replace(/\barcsin\(/g, 'Math.asin(')
    .replace(/\barccos\(/g, 'Math.acos(')
    .replace(/\barctan\(/g, 'Math.atan(');

  // Reciprocal trigonometric functions
  processedExpr = processedExpr
    .replace(/\bsec\(/g, 'customMath.sec(')
    .replace(/\bcsc\(/g, 'customMath.csc(')
    .replace(/\bcot\(/g, 'customMath.cot(')
    .replace(/\basec\(/g, 'customMath.asec(')
    .replace(/\bacsc\(/g, 'customMath.acsc(')
    .replace(/\bacot\(/g, 'customMath.acot(')
    .replace(/\barcsec\(/g, 'customMath.asec(')
    .replace(/\barccsc\(/g, 'customMath.acsc(')
    .replace(/\barccot\(/g, 'customMath.acot(');

  // Hyperbolic functions
  processedExpr = processedExpr
    .replace(/\bsinh\(/g, 'customMath.sinh(')
    .replace(/\bcosh\(/g, 'customMath.cosh(')
    .replace(/\btanh\(/g, 'customMath.tanh(')
    .replace(/\basinh\(/g, 'customMath.asinh(')
    .replace(/\bacosh\(/g, 'customMath.acosh(')
    .replace(/\batanh\(/g, 'customMath.atanh(')
    .replace(/\bsech\(/g, 'customMath.sech(')
    .replace(/\bcsch\(/g, 'customMath.csch(')
    .replace(/\bcoth\(/g, 'customMath.coth(');

  // Logarithmic and exponential functions
  processedExpr = processedExpr
    .replace(/\bexp\(/g, 'Math.exp(')
    .replace(/\bln\(/g, 'Math.log(')
    .replace(/\blog\(/g, 'Math.log10(')
    .replace(/\bsqrt\(/g, 'Math.sqrt(')
    .replace(/\bcbrt\(/g, 'Math.cbrt(')
    .replace(/\bnthroot\(([^,]+),([^)]+)\)/g, 'Math.pow($2, 1/$1)');

  // Other mathematical functions
  processedExpr = processedExpr
    .replace(/\babs\(/g, 'Math.abs(')
    .replace(/\bfloor\(/g, 'Math.floor(')
    .replace(/\bceil\(/g, 'Math.ceil(')
    .replace(/\bround\(/g, 'Math.round(')
    .replace(/\btrunc\(/g, 'Math.trunc(')
    .replace(/\bfrac\(/g, '(')
    .replace(/\bsign\(/g, 'Math.sign(')
    .replace(/\bsgn\(/g, 'customMath.sgn(')
    .replace(/\bmax\(/g, 'Math.max(')
    .replace(/\bmin\(/g, 'Math.min(');

  // Random and special functions
  processedExpr = processedExpr
    .replace(/\brandom\(\)/g, 'Math.random()')
    .replace(/\bgamma\(/g, 'customMath.gamma(')
    .replace(/\bfactorial\(/g, 'customMath.factorial(')
    .replace(/([0-9]+)!/g, 'customMath.factorial($1)');

  // Combinatorics
  processedExpr = processedExpr
    .replace(/\bnPr\(/g, 'customMath.nPr(')
    .replace(/\bnCr\(/g, 'customMath.nCr(')
    .replace(/\bgcd\(/g, 'customMath.gcd(')
    .replace(/\blcm\(/g, 'customMath.lcm(');

  // Modulo operations
  processedExpr = processedExpr.replace(/\bmod\(([^,]+),([^)]+)\)/g, '($1%$2)');
  processedExpr = processedExpr.replace(/([a-zA-Z0-9_.()]+)\s+mod\s+([a-zA-Z0-9_.()]+)/g, '($1%$2)');

  // Degree/Radian conversion
  processedExpr = processedExpr
    .replace(/\bdeg\(/g, 'customMath.deg(')
    .replace(/\brad\(/g, 'customMath.rad(');

  // Handle implicit multiplication
  processedExpr = processedExpr.replace(/(\d)([a-zA-Z])/g, '$1*$2');
  processedExpr = processedExpr.replace(/([a-zA-Z])\(/g, '$1*(');
  processedExpr = processedExpr.replace(/\)([a-zA-Z0-9])/g, ')*$1');
  processedExpr = processedExpr.replace(/(\d)\(/g, '$1*(');
  processedExpr = processedExpr.replace(/\)(\d)/g, ')*$1');

  return processedExpr;
};

/**
 * Validates if a mathematical expression is syntactically correct
 * @param expr - Mathematical expression to validate
 * @param paramValues - Object containing parameter values
 * @returns boolean indicating if expression is valid
 */
export const isValidExpression = (expr: string, paramValues: Record<string, number> = {}): boolean => {
  try {
    const processedExpr = processExpression(expr, paramValues);
    const fn = new Function('x', 'customMath', `return ${processedExpr};`);
    fn(1, customMathFunctions); // Test with x=1
    return true;
  } catch {
    return false;
  }
};

/**
 * Evaluates a mathematical expression for a given x value
 * @param expr - Mathematical expression to evaluate
 * @param xVal - X value to evaluate the expression at
 * @param paramValues - Object containing parameter values
 * @returns Evaluated y value or null if evaluation fails
 */
export const evaluateExpression = (
  expr: string, 
  xVal: number, 
  paramValues: Record<string, number> = {}
): number | null => {
  try {
    const processedExpr = processExpression(expr, paramValues);
    const fn = new Function('x', 'customMath', `return ${processedExpr};`);
    const y = fn(xVal, customMathFunctions);
    if (typeof y === 'number' && isFinite(y)) return y;
    return null;
  } catch {
    return null;
  }
};

/**
 * Evaluates parametric equations for given t value
 * @param xExpr - X parametric expression
 * @param yExpr - Y parametric expression
 * @param tVal - Parameter t value
 * @param paramValues - Object containing parameter values
 * @returns Object with x and y coordinates or null if evaluation fails
 */
export const evaluateParametricEquations = (
  xExpr: string,
  yExpr: string,
  tVal: number,
  paramValues: Record<string, number> = {}
): { x: number; y: number } | null => {
  try {
    const processedXExpr = processExpression(xExpr, paramValues).replace(/\bx\b/g, 't');
    const processedYExpr = processExpression(yExpr, paramValues).replace(/\bx\b/g, 't');
    
    const xFn = new Function('t', 'customMath', `return ${processedXExpr};`);
    const yFn = new Function('t', 'customMath', `return ${processedYExpr};`);
    
    const x = xFn(tVal, customMathFunctions);
    const y = yFn(tVal, customMathFunctions);
    
    if (typeof x === 'number' && typeof y === 'number' && isFinite(x) && isFinite(y)) {
      return { x, y };
    }
    return null;
  } catch {
    return null;
  }
};

/**
 * Evaluates polar equations for given θ value
 * @param rExpr - Radius expression in terms of θ
 * @param thetaVal - Angle θ value in radians
 * @param paramValues - Object containing parameter values
 * @returns Object with x and y coordinates or null if evaluation fails
 */
export const evaluatePolarEquation = (
  rExpr: string,
  thetaVal: number,
  paramValues: Record<string, number> = {}
): { x: number; y: number } | null => {
  try {
    const processedExpr = processExpression(rExpr, paramValues)
      .replace(/\bθ\b/g, 'theta')
      .replace(/\btheta\b/g, 'theta')
      .replace(/\bx\b/g, 'theta');
    
    const rFn = new Function('theta', 'customMath', `return ${processedExpr};`);
    const r = rFn(thetaVal, customMathFunctions);
    
    if (typeof r === 'number' && isFinite(r)) {
      const x = r * Math.cos(thetaVal);
      const y = r * Math.sin(thetaVal);
      return { x, y };
    }
    return null;
  } catch {
    return null;
  }
};

/**
 * Checks if an expression represents an implicit equation (contains both x and y)
 * @param expr - Mathematical expression to check
 * @returns boolean indicating if expression is implicit
 */
export const isImplicitEquation = (expr: string): boolean => {
  return expr.includes('x') && expr.includes('y');
};

/**
 * Evaluates implicit equations by solving for y given x
 * @param expr - Implicit equation expression (should equal 0)
 * @param xVal - X value to evaluate at
 * @param paramValues - Object containing parameter values
 * @returns Array of y values that satisfy the equation or empty array if none found
 */
export const evaluateImplicitEquation = (
  expr: string,
  xVal: number,
  paramValues: Record<string, number> = {},
  yRange: [number, number] = [-10, 10],
  steps: number = 1000
): number[] => {
  const solutions: number[] = [];
  const step = (yRange[1] - yRange[0]) / steps;
  
  try {
    // Replace x with the actual value and prepare expression for y evaluation
    let processedExpr = processExpression(expr, paramValues);
    processedExpr = processedExpr.replace(/\bx\b/g, xVal.toString());
    
    let prevValue: number | null = null;
    
    for (let i = 0; i <= steps; i++) {
      const yVal = yRange[0] + i * step;
      try {
        const testExpr = processedExpr.replace(/\by\b/g, yVal.toString());
        const fn = new Function('customMath', `return ${testExpr};`);
        const value = fn(customMathFunctions);
        
        if (typeof value === 'number' && isFinite(value)) {
          // Check for sign change (root crossing)
          if (prevValue !== null && prevValue * value < 0) {
            // Linear interpolation to find more precise root
            const prevY = yRange[0] + (i - 1) * step;
            const root = prevY - prevValue * (yVal - prevY) / (value - prevValue);
            solutions.push(root);
          } else if (Math.abs(value) < 1e-10) {
            // Direct hit
            solutions.push(yVal);
          }
          prevValue = value;
        }
      } catch {
        // Continue if evaluation fails for this y value
      }
    }
  } catch {
    // Return empty array if expression processing fails
  }
  
  return solutions;
};

/**
 * Detects the type of equation based on its syntax
 * @param expr - Mathematical expression to analyze
 * @returns Type of equation: 'explicit', 'implicit', 'parametric', or 'polar'
 */
export const detectEquationType = (expr: string): 'explicit' | 'implicit' | 'parametric' | 'polar' => {
  if (expr.includes('θ') || expr.includes('theta')) {
    return 'polar';
  }
  if (expr.includes('t') && !expr.includes('tan')) {
    return 'parametric';
  }
  if (expr.includes('x') && expr.includes('y')) {
    return 'implicit';
  }
  return 'explicit';
};

/**
 * Generates a function label based on index
 * @param index - Index of the function
 * @param functionLetters - Array of letters to use for function names
 * @returns Function label string
 */
export const getFunctionLabel = (index: number, functionLetters: string[]): string => {
  const letter = functionLetters[index] || `f${index + 1}`;
  return `${letter}(x)`;
};
