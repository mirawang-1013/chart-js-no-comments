import {ChartArea} from './geometric.js';

export type LayoutPosition = 'left' | 'top' | 'right' | 'bottom' | 'center' | 'chartArea' | {[scaleId: string]: number};

export interface LayoutItem {
  
  position: LayoutPosition;
  
  weight: number;
  
  fullSize: boolean;
  
  width: number;
  
  height: number;
  
  left: number;
  
  top: number;
  
  right: number;
  
  bottom: number;

  
  beforeLayout?(): void;
  
  draw(chartArea: ChartArea): void;
  
  getPadding?(): ChartArea;
  
  isHorizontal(): boolean;
  
  update(width: number, height: number, margins?: ChartArea): void;
}
