import { useState, useCallback } from 'react';
import { FunctionType, ParameterType, ZoomState, FunctionTemplate } from './types';
import { FUNCTION_LETTERS, PROFESSIONAL_COLORS, DEFAULT_ZOOM } from './constants';
import { getFunctionLabel } from './mathUtils';

export const useGeoGebraState = () => {
  // State - empezar sin funciones como GeoGebra
  const [functions, setFunctions] = useState<FunctionType[]>([]);
  
  const [selectedFunction, setSelectedFunction] = useState<number>(0);
  const [parameters, setParameters] = useState<ParameterType[]>([]);
  const [showGrid, setShowGrid] = useState<boolean>(true);
  const [showKeyboard, setShowKeyboard] = useState<boolean>(false);
  const [zoom, setZoom] = useState<ZoomState>(DEFAULT_ZOOM);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const [selectedTool, setSelectedTool] = useState<string>('pan');
  const [showTooltips, setShowTooltips] = useState<boolean>(true);

  // Function handlers
  const addFunction = useCallback((template?: FunctionTemplate) => {
    const newId = functions.length > 0 ? Math.max(...functions.map(f => f.id)) + 1 : 1;
    const newIndex = functions.length;
    
    const newFunction: FunctionType = {
      id: newId,
      expression: template?.expression || '',
      expressionY: template?.expressionY,
      paramMin: template?.paramMin,
      paramMax: template?.paramMax,
      color: PROFESSIONAL_COLORS[(newId - 1) % PROFESSIONAL_COLORS.length],
      visible: true,
      label: getFunctionLabel(newIndex, FUNCTION_LETTERS),
      lineWidth: 2,
      mode: template?.mode || 'cartesian'
    };
    
    setFunctions(prev => [...prev, newFunction]);
    setSelectedFunction(newId);
  }, [functions]);

  const updateFunction = useCallback((id: number, field: keyof FunctionType, value: string | number | boolean) => {
    setFunctions(prev => prev.map(func => 
      func.id === id ? { ...func, [field]: value } : func
    ));
  }, []);

  const removeFunction = useCallback((id: number) => {
    setFunctions(prev => {
      const newFunctions = prev.filter(func => func.id !== id);
      if (selectedFunction === id) {
        setSelectedFunction(newFunctions.length > 0 ? newFunctions[0]?.id || 0 : 0);
      }
      return newFunctions;
    });
  }, [selectedFunction]);

  // Parameter handlers
  const addParameter = useCallback(() => {
    setParameters(prev => {
      const newParam: ParameterType = {
        id: Date.now(),
        name: `a${prev.length + 1}`,
        value: 1,
        min: -5,
        max: 5,
        step: 0.1
      };
      return [...prev, newParam];
    });
  }, []);

  const updateParameter = useCallback((id: number, field: keyof ParameterType, value: string | number) => {
    setParameters(prev => prev.map(param =>
      param.id === id ? { ...param, [field]: value } : param
    ));
  }, []);

  const removeParameter = useCallback((id: number) => {
    setParameters(prev => prev.filter(param => param.id !== id));
  }, []);

  // Zoom utilities como GeoGebra
  const zoomToCenter = useCallback((factor: number) => {
    setZoom(prev => {
      const centerX = (prev.x[0] + prev.x[1]) / 2;
      const centerY = (prev.y[0] + prev.y[1]) / 2;
      const rangeX = (prev.x[1] - prev.x[0]) * factor;
      const rangeY = (prev.y[1] - prev.y[0]) * factor;
      
      // Límites de zoom para evitar valores extremos
      const minRange = 0.001;
      const maxRange = 1000;
      
      const newRangeX = Math.max(minRange, Math.min(maxRange, rangeX));
      const newRangeY = Math.max(minRange, Math.min(maxRange, rangeY));
      
      return {
        x: [centerX - newRangeX / 2, centerX + newRangeX / 2],
        y: [centerY - newRangeY / 2, centerY + newRangeY / 2]
      };
    });
  }, []);

  const fitToView = useCallback(() => {
    // Si hay funciones visibles, ajustar el zoom para mostrarlas mejor
    const visibleFunctions = functions.filter(f => f.visible && f.expression.trim());
    if (visibleFunctions.length > 0) {
      // Para funciones simples, usar un rango estándar optimizado más amplio
      setZoom({ x: [-20, 20], y: [-15, 15] });
    } else {
      setZoom(DEFAULT_ZOOM);
    }
  }, [functions]);

  // Tool handlers
  const handleToolClick = useCallback((toolId: string) => {
    switch (toolId) {
      case 'zoomIn':
        zoomToCenter(0.7); // Factor más suave como GeoGebra
        break;
      case 'zoomOut':
        zoomToCenter(1.4); // Factor más suave como GeoGebra
        break;
      case 'home':
        fitToView();
        break;
      case 'fitView':
        fitToView();
        break;
      case 'pan':
        setSelectedTool('pan');
        break;
      case 'zoom':
        setSelectedTool('zoom');
        break;
      default:
        setSelectedTool(toolId);
    }
  }, [zoomToCenter, fitToView]);

  // Keyboard input handler
  const handleKeyboardInput = useCallback((value: string) => {
    const selectedFunc = functions.find(f => f.id === selectedFunction);
    if (!selectedFunc) return;

    let newExpression = selectedFunc.expression;

    switch (value) {
      case 'clear':
        newExpression = '';
        break;
      case 'backspace':
        newExpression = newExpression.slice(0, -1);
        break;
      default:
        newExpression += value;
        break;
    }

    setFunctions(prev => prev.map(func => 
      func.id === selectedFunction ? { ...func, expression: newExpression } : func
    ));
  }, [functions, selectedFunction]);

  return {
    // State
    functions,
    selectedFunction,
    parameters,
    showGrid,
    showKeyboard,
    zoom,
    isAnimating,
    selectedTool,
    showTooltips,
    
    // Setters
    setSelectedFunction,
    setShowGrid,
    setShowKeyboard,
    setZoom,
    setIsAnimating,
    setSelectedTool,
    setShowTooltips,
    setParameters,
    
    // Handlers
    addFunction,
    updateFunction,
    removeFunction,
    addParameter,
    updateParameter,
    removeParameter,
    handleToolClick,
    handleKeyboardInput
  };
};
