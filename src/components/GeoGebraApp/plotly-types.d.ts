// Plotly types declarations
/* eslint-disable @typescript-eslint/no-explicit-any */
declare module 'react-plotly.js' {
  import * as React from 'react';
  
  export interface PlotlyData {
    x?: (number | string | null)[];
    y?: (number | string | null)[];
    type?: string;
    mode?: string;
    name?: string;
    line?: {
      color?: string;
      width?: number;
    };
    connectgaps?: boolean;
    hovertemplate?: string;
    [key: string]: any;
  }

  export interface PlotlyLayout {
    paper_bgcolor?: string;
    plot_bgcolor?: string;
    showlegend?: boolean;
    legend?: any;
    xaxis?: any;
    yaxis?: any;
    margin?: any;
    font?: any;
    hovermode?: string;
    dragmode?: string;
    [key: string]: any;
  }

  export interface PlotlyConfig {
    displayModeBar?: boolean;
    displaylogo?: boolean;
    responsive?: boolean;
    showTips?: boolean;
    [key: string]: any;
  }

  export interface PlotProps {
    data: PlotlyData[];
    layout?: PlotlyLayout;
    config?: PlotlyConfig;
    style?: React.CSSProperties;
    onRelayout?: (eventdata: { [key: string]: any }) => void;
    [key: string]: any;
  }

  const Plot: React.ComponentType<PlotProps>;
  export default Plot;
}
