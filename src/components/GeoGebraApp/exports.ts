// Main component export
export { default } from './index';

// Type exports
export type {
  FunctionType,
  ParameterType,
  PlotDataType,
  ZoomState,
  TooltipProps,
  KeyboardPanelProps,
  ToolType,
  KeyboardTab
} from './types';

// Component exports
export { Header } from './Header';
export { Sidebar } from './Sidebar';
export { FunctionsPanel } from './FunctionsPanel';
export { PlotArea } from './PlotArea';
export { IntegratedKeyboardPanel } from './IntegratedKeyboardPanel';
export { Tooltip } from './Tooltip';
export { NumberPad, KeyboardButton } from './NumberPad';
export { FunctionPad } from './FunctionPad';
export { LetterPad } from './LetterPad';
export { SymbolPad } from './SymbolPad';

// Hook exports
export { useGeoGebraState } from './useGeoGebraState';
export { usePlotData } from './usePlotData';
export { useAnimation } from './useAnimation';

// Utility exports
export {
  isValidExpression,
  evaluateExpression,
  getFunctionLabel
} from './mathUtils';

// Constants exports
export {
  FUNCTION_LETTERS,
  PROFESSIONAL_COLORS,
  TOOLS,
  KEYBOARD_TABS,
  DEFAULT_ZOOM
} from './constants';
