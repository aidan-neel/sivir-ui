import { createContext } from '@sivir-ui/svelte/utils';
import type { CanvasState } from './canvas-state.svelte';
import type { ChartState } from './chart-state.svelte';
import type { ChartReadout, ChartReadoutItem } from './types';

export type ChartContext = Pick<ChartState, keyof ChartState>;

export type TooltipContext = {
    readonly readout: ChartReadout;
    getItem(name: string): ChartReadoutItem | undefined;
};

export const { set: setChartContext, get: getChartContext } = createContext<ChartContext>('chart');
export const { set: setCanvasContext, get: getCanvasContext } =
    createContext<CanvasState>('chart-canvas');
export const { set: setTooltipContext, get: getTooltipContext } =
    createContext<TooltipContext>('chart-tooltip');
