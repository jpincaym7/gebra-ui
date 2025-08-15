import { GeometricObject, Point, Line, Circle } from './types';
import { PROFESSIONAL_COLORS } from './constants';

export class GeometryEngine {
  private objects: Map<string, GeometricObject> = new Map();
  private nextId = 1;

  // Generar ID único
  private generateId(): string {
    return `obj_${this.nextId++}`;
  }

  // Crear punto
  createPoint(x: number, y: number, label?: string): GeometricObject {
    const id = this.generateId();
    const point: Point = {
      id,
      x,
      y,
      label,
      color: PROFESSIONAL_COLORS[0],
      size: 6,
      visible: true,
      draggable: true,
      fixed: false
    };

    const obj: GeometricObject = {
      id,
      type: 'point',
      label,
      color: point.color,
      visible: true,
      data: point,
      dependencies: []
    };

    this.objects.set(id, obj);
    return obj;
  }

  // Crear línea (recta, segmento o rayo)
  createLine(
    point1Id: string, 
    point2Id: string, 
    type: 'line' | 'segment' | 'ray' = 'line',
    label?: string
  ): GeometricObject | null {
    const p1 = this.objects.get(point1Id);
    const p2 = this.objects.get(point2Id);
    
    if (!p1 || !p2 || p1.type !== 'point' || p2.type !== 'point') {
      return null;
    }

    const id = this.generateId();
    const line: Line = {
      id,
      type,
      point1: point1Id,
      point2: point2Id,
      label,
      color: PROFESSIONAL_COLORS[1],
      lineWidth: 2,
      visible: true,
      style: 'solid'
    };

    const obj: GeometricObject = {
      id,
      type: type === 'line' ? 'line' : type === 'segment' ? 'segment' : 'ray',
      label,
      color: line.color,
      visible: true,
      data: line,
      dependencies: [point1Id, point2Id]
    };

    this.objects.set(id, obj);
    return obj;
  }

  // Crear recta perpendicular
  createPerpendicular(lineId: string, pointId: string, label?: string): GeometricObject | null {
    const line = this.objects.get(lineId);
    const point = this.objects.get(pointId);
    
    if (!line || !point || point.type !== 'point') {
      return null;
    }

    const lineData = line.data as Line;
    const pointData = point.data as Point;
    const p1 = this.objects.get(lineData.point1)?.data as Point;
    const p2 = this.objects.get(lineData.point2)?.data as Point;

    if (!p1 || !p2) return null;

    // Calcular vector director de la línea original
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;

    // Vector perpendicular (-dy, dx)
    const perpDx = -dy;
    const perpDy = dx;

    // Normalizar y crear segundo punto de la perpendicular
    const length = Math.sqrt(perpDx * perpDx + perpDy * perpDy);
    const scale = 10; // Longitud arbitraria para visualización
    
    const newX = pointData.x + (perpDx / length) * scale;
    const newY = pointData.y + (perpDy / length) * scale;

    // Crear punto auxiliar para la perpendicular
    const auxPoint = this.createPoint(newX, newY);
    
    // Crear la línea perpendicular
    return this.createLine(pointId, auxPoint.id, 'line', label);
  }

  // Crear recta paralela
  createParallel(lineId: string, pointId: string, label?: string): GeometricObject | null {
    const line = this.objects.get(lineId);
    const point = this.objects.get(pointId);
    
    if (!line || !point || point.type !== 'point') {
      return null;
    }

    const lineData = line.data as Line;
    const pointData = point.data as Point;
    const p1 = this.objects.get(lineData.point1)?.data as Point;
    const p2 = this.objects.get(lineData.point2)?.data as Point;

    if (!p1 || !p2) return null;

    // Calcular vector director de la línea original
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;

    // Crear segundo punto de la paralela usando el mismo vector director
    const newX = pointData.x + dx;
    const newY = pointData.y + dy;

    // Crear punto auxiliar para la paralela
    const auxPoint = this.createPoint(newX, newY);
    
    // Crear la línea paralela
    return this.createLine(pointId, auxPoint.id, 'line', label);
  }

  // Crear círculo
  createCircle(
    centerPointId: string, 
    radiusPointId: string, 
    label?: string
  ): GeometricObject | null {
    const centerPoint = this.objects.get(centerPointId);
    const radiusPoint = this.objects.get(radiusPointId);
    
    if (!centerPoint || !radiusPoint || 
        centerPoint.type !== 'point' || radiusPoint.type !== 'point') {
      return null;
    }

    const centerData = centerPoint.data as Point;
    const radiusData = radiusPoint.data as Point;

    // Calcular radio
    const radius = Math.sqrt(
      Math.pow(radiusData.x - centerData.x, 2) + 
      Math.pow(radiusData.y - centerData.y, 2)
    );

    const id = this.generateId();
    const circle: Circle = {
      id,
      centerPoint: centerPointId,
      radiusPoint: radiusPointId,
      radius,
      label,
      color: PROFESSIONAL_COLORS[3],
      lineWidth: 2,
      visible: true,
      style: 'solid',
      filled: false
    };

    const obj: GeometricObject = {
      id,
      type: 'circle',
      label,
      color: circle.color,
      visible: true,
      data: circle,
      dependencies: [centerPointId, radiusPointId]
    };

    this.objects.set(id, obj);
    return obj;
  }

  // Crear punto medio
  createMidpoint(point1Id: string, point2Id: string, label?: string): GeometricObject | null {
    const p1 = this.objects.get(point1Id);
    const p2 = this.objects.get(point2Id);
    
    if (!p1 || !p2 || p1.type !== 'point' || p2.type !== 'point') {
      return null;
    }

    const p1Data = p1.data as Point;
    const p2Data = p2.data as Point;

    const midX = (p1Data.x + p2Data.x) / 2;
    const midY = (p1Data.y + p2Data.y) / 2;

    const midpoint = this.createPoint(midX, midY, label);
    
    // Actualizar dependencias
    midpoint.dependencies = [point1Id, point2Id];
    this.objects.set(midpoint.id, midpoint);

    return midpoint;
  }

  // Actualizar objeto
  updateObject(id: string, field: string, value: string | number | boolean): boolean {
    const obj = this.objects.get(id);
    if (!obj) return false;

    // Actualizar campos específicos de manera segura
    switch (field) {
      case 'visible':
        obj.visible = value as boolean;
        break;
      case 'label':
        obj.label = value as string;
        break;
      case 'color':
        obj.color = value as string;
        break;
      default:
        // Para otros campos, actualizar en los datos específicos
        if (obj.type === 'point') {
          const pointData = obj.data as Point;
          if (field === 'x') pointData.x = value as number;
          if (field === 'y') pointData.y = value as number;
          if (field === 'size') pointData.size = value as number;
          if (field === 'draggable') pointData.draggable = value as boolean;
        }
        break;
    }

    // Manejar casos especiales
    if (obj.type === 'point' && (field === 'x' || field === 'y')) {
      this.updateDependentObjects(id);
    }

    this.objects.set(id, obj);
    return true;
  }

  // Actualizar objetos dependientes cuando un punto se mueve
  private updateDependentObjects(pointId: string): void {
    this.objects.forEach(obj => {
      if (obj.dependencies.includes(pointId)) {
        if (obj.type === 'circle') {
          const circleData = obj.data as Circle;
          const centerPoint = this.objects.get(circleData.centerPoint)?.data as Point;
          const radiusPoint = this.objects.get(circleData.radiusPoint!)?.data as Point;
          
          if (centerPoint && radiusPoint) {
            const newRadius = Math.sqrt(
              Math.pow(radiusPoint.x - centerPoint.x, 2) + 
              Math.pow(radiusPoint.y - centerPoint.y, 2)
            );
            circleData.radius = newRadius;
            this.objects.set(obj.id, obj);
          }
        }
        // Agregar más casos según necesidad (actualizar punto medio, etc.)
      }
    });
  }

  // Eliminar objeto
  removeObject(id: string): boolean {
    // Verificar dependencias antes de eliminar
    const dependentObjects = Array.from(this.objects.values())
      .filter(obj => obj.dependencies.includes(id));
    
    // Eliminar objetos dependientes primero
    dependentObjects.forEach(obj => this.removeObject(obj.id));
    
    return this.objects.delete(id);
  }

  // Obtener todos los objetos
  getAllObjects(): GeometricObject[] {
    return Array.from(this.objects.values());
  }

  // Obtener objeto por ID
  getObject(id: string): GeometricObject | undefined {
    return this.objects.get(id);
  }

  // Buscar punto cerca de coordenadas (para selección)
  findPointNear(x: number, y: number, tolerance = 0.5): GeometricObject | null {
    for (const obj of this.objects.values()) {
      if (obj.type === 'point' && obj.visible) {
        const point = obj.data as Point;
        const distance = Math.sqrt(
          Math.pow(point.x - x, 2) + Math.pow(point.y - y, 2)
        );
        if (distance <= tolerance) {
          return obj;
        }
      }
    }
    return null;
  }

  // Buscar línea cerca de coordenadas
  findLineNear(x: number, y: number, tolerance = 0.3): GeometricObject | null {
    for (const obj of this.objects.values()) {
      if ((obj.type === 'line' || obj.type === 'segment' || obj.type === 'ray') && obj.visible) {
        const line = obj.data as Line;
        const p1 = this.objects.get(line.point1)?.data as Point;
        const p2 = this.objects.get(line.point2)?.data as Point;
        
        if (p1 && p2) {
          const distance = this.distancePointToLine(x, y, p1.x, p1.y, p2.x, p2.y);
          if (distance <= tolerance) {
            return obj;
          }
        }
      }
    }
    return null;
  }

  // Calcular distancia de punto a línea
  private distancePointToLine(
    px: number, py: number, 
    x1: number, y1: number, 
    x2: number, y2: number
  ): number {
    const A = px - x1;
    const B = py - y1;
    const C = x2 - x1;
    const D = y2 - y1;

    const dot = A * C + B * D;
    const lenSq = C * C + D * D;
    
    if (lenSq === 0) return Math.sqrt(A * A + B * B);

    const param = dot / lenSq;
    
    let xx: number, yy: number;
    
    if (param < 0) {
      xx = x1;
      yy = y1;
    } else if (param > 1) {
      xx = x2;
      yy = y2;
    } else {
      xx = x1 + param * C;
      yy = y1 + param * D;
    }

    const dx = px - xx;
    const dy = py - yy;
    return Math.sqrt(dx * dx + dy * dy);
  }

  // Limpiar todos los objetos
  clear(): void {
    this.objects.clear();
    this.nextId = 1;
  }
}
