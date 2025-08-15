'use client';
import React, { useState } from 'react';
import { TooltipProps } from './types';

export const Tooltip: React.FC<TooltipProps> = ({ 
  children, 
  content, 
  position = 'top' 
}) => {
  const [showTooltip, setShowTooltip] = useState(false);
  
  if (!content) return <>{children}</>;
  
  return (
    <div 
      className="relative inline-block"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      {children}
      {showTooltip && (
        <div className={`absolute z-50 px-2 py-1 text-xs text-white bg-gray-800 rounded shadow-lg whitespace-nowrap ${
          position === 'top' ? '-top-8 left-1/2 transform -translate-x-1/2' :
          position === 'bottom' ? '-bottom-8 left-1/2 transform -translate-x-1/2' :
          position === 'left' ? 'right-full top-1/2 transform -translate-y-1/2 mr-2' :
          'left-full top-1/2 transform -translate-y-1/2 ml-2'
        }`}>
          {content}
          <div className={`absolute w-0 h-0 ${
            position === 'top' ? 'top-full left-1/2 transform -translate-x-1/2 border-l-2 border-r-2 border-t-4 border-transparent border-t-gray-800' :
            position === 'bottom' ? 'bottom-full left-1/2 transform -translate-x-1/2 border-l-2 border-r-2 border-b-4 border-transparent border-b-gray-800' :
            position === 'left' ? 'left-full top-1/2 transform -translate-y-1/2 border-t-2 border-b-2 border-l-4 border-transparent border-l-gray-800' :
            'right-full top-1/2 transform -translate-y-1/2 border-t-2 border-b-2 border-r-4 border-transparent border-r-gray-800'
          }`} />
        </div>
      )}
    </div>
  );
};
