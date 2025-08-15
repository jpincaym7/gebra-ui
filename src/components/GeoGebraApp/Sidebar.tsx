'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { FunctionType, FunctionTemplate, GeometricObject, GeometryToolId } from './types';
import { FunctionsPanel } from './FunctionsPanel';
import { GeometryPanel } from './GeometryPanel';
import { GeometryToolbar } from './GeometryToolbar';

interface SidebarProps {
  functions: FunctionType[];
  selectedFunction: number;
  onFunctionSelect: (id: number) => void;
  onFunctionUpdate: (id: number, field: keyof FunctionType, value: string | number | boolean) => void;
  onFunctionRemove: (id: number) => void;
  onFunctionAdd: (template?: FunctionTemplate) => void;
  
  // Propiedades de geometría
  geometricObjects: GeometricObject[];
  selectedGeometryTool: GeometryToolId;
  selectedObject: string | null;
  currentStep?: string;
  onGeometryToolSelect: (tool: GeometryToolId) => void;
  onObjectSelect: (id: string) => void;
  onObjectUpdate: (id: string, field: string, value: string | number | boolean) => void;
  onObjectRemove: (id: string) => void;
  onObjectAdd: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  functions,
  selectedFunction,
  onFunctionSelect,
  onFunctionUpdate,
  onFunctionRemove,
  onFunctionAdd,
  
  geometricObjects,
  selectedGeometryTool,
  selectedObject,
  currentStep,
  onGeometryToolSelect,
  onObjectSelect,
  onObjectUpdate,
  onObjectRemove,
  onObjectAdd
}) => {
  const [activeTab, setActiveTab] = useState<'functions' | 'geometry'>('functions');

  return (
    <div className="w-80 bg-gray-50 border-r border-gray-200 flex flex-col h-full">
      {/* Tab Navigation */}
      <div className="bg-white border-b border-gray-200 flex-shrink-0">
        <div className="flex">
          <button
            onClick={() => setActiveTab('functions')}
            className={`flex-1 px-4 py-3 text-sm font-medium transition-colors duration-200 flex items-center justify-center gap-2 ${
              activeTab === 'functions'
                ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
            }`}
          >
            <Image 
              src="/images/funciones.png"
              alt="Functions Icon"
              width={16}
              height={16}
              className="w-4 h-4"
            />
            Funciones
          </button>
          <button
            onClick={() => setActiveTab('geometry')}
            className={`flex-1 px-4 py-3 text-sm font-medium transition-colors duration-200 flex items-center justify-center gap-2 ${
              activeTab === 'geometry'
                ? 'text-purple-600 border-b-2 border-purple-600 bg-purple-50'
                : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
            }`}
          >
            <Image 
              src="https://www.clipartmax.com/png/small/336-3369986_geometry-outline-by-smashicons-form-icon-geometric-shape-outline-png.png"
              alt="Geometry Icon"
              width={16}
              height={16}
              className="w-4 h-4"
            />
            Geometría
          </button>
        </div>
      </div>

      {/* Content - Configuración mejorada de scroll para escritorio */}
      <div className="flex-1 min-h-0 overflow-hidden">
        {activeTab === 'functions' ? (
          <div className="h-full overflow-y-auto sidebar-scroll functions-scroll">
            <FunctionsPanel
              functions={functions}
              selectedFunction={selectedFunction}
              onFunctionSelect={onFunctionSelect}
              onFunctionUpdate={onFunctionUpdate}
              onFunctionRemove={onFunctionRemove}
              onFunctionAdd={onFunctionAdd}
            />
          </div>
        ) : (
          <div className="flex flex-col h-full">
            {/* Geometry Toolbar - Fijo en la parte superior */}
            <div className="flex-shrink-0">
              <GeometryToolbar
                selectedTool={selectedGeometryTool}
                onToolSelect={onGeometryToolSelect}
                currentStep={currentStep}
              />
            </div>
            
            {/* Geometry Objects Panel - Con scroll independiente */}
            <div className="flex-1 min-h-0 overflow-y-auto sidebar-scroll geometry-scroll">
              <GeometryPanel
                objects={geometricObjects}
                selectedObject={selectedObject}
                onObjectSelect={onObjectSelect}
                onObjectUpdate={onObjectUpdate}
                onObjectRemove={onObjectRemove}
                onObjectAdd={onObjectAdd}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
