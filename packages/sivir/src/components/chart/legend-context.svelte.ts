import { createContext } from '@sivir-ui/svelte/utils';

export type LegendContext = Readonly<{
    interactive: boolean;
}>;

export const { set: setLegendContext, get: getLegendContext } =
    createContext<LegendContext>('chart-legend');
