<script lang="ts">
    import Bird from '@lucide/svelte/icons/bird';
    import Hexagon from '@lucide/svelte/icons/hexagon';
    import Laptop from '@lucide/svelte/icons/laptop';
    import Mountain from '@lucide/svelte/icons/mountain';
    import type { ModelSelectorOption } from '@sivir-ui/svelte/components/model-selector';
    import * as ModelSelector from '@sivir-ui/svelte/components/model-selector';
    import type { ModelSelectorVariant } from '../playground/playground';

    let {
        variant = 'outline'
    }: {
        variant?: ModelSelectorVariant;
    } = $props();

    const low = { value: 'low', label: 'Low' };
    const medium = { value: 'medium', label: 'Medium' };
    const high = { value: 'high', label: 'High' };
    const max = { value: 'max', label: 'Max' };

    const models: ModelSelectorOption[] = [
        {
            value: 'sivir-3.1',
            name: 'Sivir 3.1',
            provider: 'Sivir',
            icon: Hexagon,
            facts: [{ label: 'Context', value: '400k' }],
            efforts: [low, medium, high, max]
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
        },
        {
            value: 'northlight-4',
            name: 'Northlight 4',
            provider: 'Northlight',
            icon: Mountain,
            facts: [{ label: 'Context', value: '200k' }],
            efforts: [medium, high]
        },
        {
            value: 'northlight-flash',
            name: 'Northlight Flash',
            provider: 'Northlight',
            icon: Mountain,
            facts: [{ label: 'Context', value: '128k' }]
        },
        {
            value: 'coder-32b',
            name: 'Coder 32B',
            provider: 'Local',
            icon: Laptop,
            facts: [{ label: 'Context', value: '64k' }]
        }
    ];

    let value = $state('sivir-3.1');
    let effort = $state('high');
    let favorites = $state(['sivir-3.1', 'halcyon-swift']);
</script>

<ModelSelector.Root {models} bind:value bind:effort bind:favorites>
    <ModelSelector.Trigger {variant} />
    <ModelSelector.Content />
</ModelSelector.Root>
