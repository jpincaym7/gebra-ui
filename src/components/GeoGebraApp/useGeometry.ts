import { useState, useCallback } from 'react';
import { GeometricObject, GeometryToolId } from './types';
import { GeometryEngine } from './GeometryEngine';

export const useGeometry = () => {
  const [geometryEngine] = useState(() => new GeometryEngine());
  const [geometricObjects, setGeometricObjects] = useState<GeometricObject[]>([]);
  const [selectedGeometryTool, setSelectedGeometryTool] = useState<GeometryToolId>('select');
  const [selectedObject, setSelectedObject] = useState<string | null>(null);
  const [constructionStep, setConstructionStep] = useState<{
    tool: GeometryToolId;
    selectedPoints: string[];
    selectedLines: string[];
    message: string;
  } | null>(null);

  // Actualizar la lista de objetos geométricos
  const updateGeometricObjects = useCallback(() => {
    setGeometricObjects(geometryEngine.getAllObjects());
  }, [geometryEngine]);

  // Inicializar construcción de objeto
  const initializeConstruction = useCallback((tool: GeometryToolId, x: number, y: number) => {
    const nearPoint = geometryEngine.findPointNear(x, y);
    const nearLine = geometryEngine.findLineNear(x, y);

    switch (tool) {
      case 'line':
      case 'segment':
      case 'ray':
        if (nearPoint) {
          setConstructionStep({
            tool,
            selectedPoints: [nearPoint.id],
            selectedLines: [],
            message: `Selecciona el segundo punto para la ${tool === 'line' ? 'recta' : tool === 'segment' ? 'segmento' : 'rayo'}`
          });
        } else {
          // Crear primer punto
          const point = geometryEngine.createPoint(x, y, `P${Date.now()}`);
          setConstructionStep({
            tool,
            selectedPoints: [point.id],
            selectedLines: [],
            message: `Punto creado. Selecciona el segundo punto para la ${tool === 'line' ? 'recta' : tool === 'segment' ? 'segmento' : 'rayo'}`
          });
          updateGeometricObjects();
        }
        break;

      case 'circle-center-point':
        if (nearPoint) {
          setConstructionStep({
            tool,
            selectedPoints: [nearPoint.id],
            selectedLines: [],
            message: 'Selecciona un punto en la circunferencia'
          });
        } else {
          // Crear punto centro
          const center = geometryEngine.createPoint(x, y, `C${Date.now()}`);
          setConstructionStep({
            tool,
            selectedPoints: [center.id],
            selectedLines: [],
            message: 'Centro creado. Selecciona un punto en la circunferencia'
          });
          updateGeometricObjects();
        }
        break;

      case 'perpendicular':
      case 'parallel':
        if (nearLine) {
          setConstructionStep({
            tool,
            selectedPoints: [],
            selectedLines: [nearLine.id],
            message: `Recta seleccionada. Selecciona un punto para la ${tool === 'perpendicular' ? 'perpendicular' : 'paralela'}`
          });
        } else {
          setConstructionStep({
            tool,
            selectedPoints: [],
            selectedLines: [],
            message: `Primero selecciona una recta o segmento`
          });
        }
        break;

      case 'midpoint':
        if (nearPoint) {
          setConstructionStep({
            tool,
            selectedPoints: [nearPoint.id],
            selectedLines: [],
            message: 'Selecciona el segundo punto para calcular el punto medio'
          });
        } else {
          // Crear primer punto
          const point = geometryEngine.createPoint(x, y, `P${Date.now()}`);
          setConstructionStep({
            tool,
            selectedPoints: [point.id],
            selectedLines: [],
            message: 'Punto creado. Selecciona el segundo punto para calcular el punto medio'
          });
          updateGeometricObjects();
        }
        break;

      default:
        break;
    }
  }, [geometryEngine, updateGeometricObjects]);

  // Continuar construcción existente
  const continueConstruction = useCallback((x: number, y: number) => {
    if (!constructionStep) return;

    const { tool, selectedPoints, selectedLines } = constructionStep;
    const nearPoint = geometryEngine.findPointNear(x, y);

    switch (tool) {
      case 'line':
      case 'segment':
      case 'ray':
        if (selectedPoints.length === 1) {
          let secondPointId: string;
          if (nearPoint && nearPoint.id !== selectedPoints[0]) {
            secondPointId = nearPoint.id;
          } else {
            // Crear segundo punto
            const point = geometryEngine.createPoint(x, y, `P${Date.now()}`);
            secondPointId = point.id;
            updateGeometricObjects();
          }
          
          // Crear la línea
          geometryEngine.createLine(selectedPoints[0], secondPointId, tool);
          updateGeometricObjects();
          setConstructionStep(null);
        }
        break;

      case 'circle-center-point':
        if (selectedPoints.length === 1) {
          let radiusPointId: string;
          if (nearPoint && nearPoint.id !== selectedPoints[0]) {
            radiusPointId = nearPoint.id;
          } else {
            // Crear punto en la circunferencia
            const point = geometryEngine.createPoint(x, y, `R${Date.now()}`);
            radiusPointId = point.id;
            updateGeometricObjects();
          }
          
          // Crear el círculo
          geometryEngine.createCircle(selectedPoints[0], radiusPointId);
          updateGeometricObjects();
          setConstructionStep(null);
        }
        break;

      case 'perpendicular':
        if (selectedLines.length === 1) {
          let pointId: string;
          if (nearPoint) {
            pointId = nearPoint.id;
          } else {
            // Crear punto
            const point = geometryEngine.createPoint(x, y, `P${Date.now()}`);
            pointId = point.id;
            updateGeometricObjects();
          }
          
          // Crear perpendicular
          geometryEngine.createPerpendicular(selectedLines[0], pointId);
          updateGeometricObjects();
          setConstructionStep(null);
        }
        break;

      case 'parallel':
        if (selectedLines.length === 1) {
          let pointId: string;
          if (nearPoint) {
            pointId = nearPoint.id;
          } else {
            // Crear punto
            const point = geometryEngine.createPoint(x, y, `P${Date.now()}`);
            pointId = point.id;
            updateGeometricObjects();
          }
          
          // Crear paralela
          geometryEngine.createParallel(selectedLines[0], pointId);
          updateGeometricObjects();
          setConstructionStep(null);
        }
        break;

      case 'midpoint':
        if (selectedPoints.length === 1) {
          let secondPointId: string;
          if (nearPoint && nearPoint.id !== selectedPoints[0]) {
            secondPointId = nearPoint.id;
          } else {
            // Crear segundo punto
            const point = geometryEngine.createPoint(x, y, `P${Date.now()}`);
            secondPointId = point.id;
            updateGeometricObjects();
          }
          
          // Crear punto medio
          geometryEngine.createMidpoint(selectedPoints[0], secondPointId);
          updateGeometricObjects();
          setConstructionStep(null);
        }
        break;

      default:
        break;
    }
  }, [constructionStep, geometryEngine, updateGeometricObjects]);

  // Manejar clic en el plano para crear objetos
  const handlePlotClick = useCallback((x: number, y: number) => {
    if (selectedGeometryTool === 'point') {
      // Crear punto directamente
      geometryEngine.createPoint(x, y);
      updateGeometricObjects();
      return;
    }

    // Para otras herramientas, manejar el proceso de construcción paso a paso
    if (!constructionStep || constructionStep.tool !== selectedGeometryTool) {
      // Iniciar nueva construcción
      initializeConstruction(selectedGeometryTool, x, y);
    } else {
      // Continuar construcción existente
      continueConstruction(x, y);
    }
  }, [selectedGeometryTool, constructionStep, geometryEngine, updateGeometricObjects, initializeConstruction, continueConstruction]);

  // Actualizar objeto geométrico
  const updateGeometricObject = useCallback((id: string, field: string, value: string | number | boolean) => {
    geometryEngine.updateObject(id, field, value);
    updateGeometricObjects();
  }, [geometryEngine, updateGeometricObjects]);

  // Eliminar objeto geométrico
  const removeGeometricObject = useCallback((id: string) => {
    geometryEngine.removeObject(id);
    updateGeometricObjects();
    if (selectedObject === id) {
      setSelectedObject(null);
    }
  }, [geometryEngine, updateGeometricObjects, selectedObject]);

  // Cambiar herramienta geométrica
  const setGeometryTool = useCallback((tool: GeometryToolId) => {
    setSelectedGeometryTool(tool);
    setConstructionStep(null); // Cancelar construcción en progreso
  }, []);

  // Obtener mensaje de estado actual
  const getCurrentMessage = useCallback(() => {
    if (constructionStep) {
      return constructionStep.message;
    }
    return '';
  }, [constructionStep]);

  return {
    // Estado
    geometricObjects,
    selectedGeometryTool,
    selectedObject,
    constructionStep,
    
    // Acciones
    handlePlotClick,
    updateGeometricObject,
    removeGeometricObject,
    setGeometryTool,
    setSelectedObject,
    getCurrentMessage,
    
    // Utilidades
    clearAll: () => {
      geometryEngine.clear();
      updateGeometricObjects();
      setConstructionStep(null);
      setSelectedObject(null);
    }
  };
};
