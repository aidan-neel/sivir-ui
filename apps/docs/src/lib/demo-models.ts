import Bird from '@lucide/svelte/icons/bird';
import Hexagon from '@lucide/svelte/icons/hexagon';
import type { ModelSelectorOption } from '@sivir-ui/svelte/components/model-selector';

const low = {
    value: 'low',
    label: 'Low'
};
const medium = {
    value: 'medium',
    label: 'Medium'
};
const high = {
    value: 'high',
    label: 'High'
};

/** Fictional models for the composers in the Studio and Themes previews. */
export const demoModels: ModelSelectorOption[] = [
    {
        value: 'sivir-3.1',
        name: 'Sivir 3.1',
        provider: 'Sivir',
        icon: Hexagon,
        facts: [{ label: 'Context', value: '400k' }],
        efforts: [low, medium, high]
    },
    {
        value: 'sivir-mini',
        name: 'Sivir Mini',
        provider: 'Sivir',
        icon: Hexagon,
        facts: [{ label: 'Context', value: '200k' }],
        efforts: [low, medium]
    },
    {
        value: 'halcyon-large',
        name: 'Halcyon Large',
        provider: 'Halcyon',
        icon: Bird,
        facts: [{ label: 'Context', value: '1M' }],
        efforts: [low, medium, high]
    },
    {
        value: 'halcyon-swift',
        name: 'Halcyon Swift',
        provider: 'Halcyon',
        icon: Bird,
        facts: [{ label: 'Context', value: '256k' }]
    }
];
