<script lang="ts">
    import type { ModelSelectorOption } from '@sivir-ui/svelte/components/model-selector';
    import * as ModelSelector from '@sivir-ui/svelte/components/model-selector';

    let {
        listOnly = false,
        extraModels = 0,
        onValueChange,
        onEffortChange
    }: {
        listOnly?: boolean;
        extraModels?: number;
        onValueChange?: (value: string) => void;
        onEffortChange?: (effort: string) => void;
    } = $props();

    const low = { value: 'low', label: 'Low' };
    const medium = { value: 'medium', label: 'Medium' };
    const high = { value: 'high', label: 'High' };
    const models: ModelSelectorOption[] = $derived([
        {
            value: 'sivir-3.1',
            name: 'Sivir 3.1',
            provider: 'Sivir',
            facts: [{ label: 'Context', value: '400k' }],
            efforts: [low, medium, high]
        },
        {
            value: 'sivir-mini',
            name: 'Sivir Mini',
            provider: 'Sivir',
            keywords: ['fast'],
            efforts: [low, medium]
        },
        { value: 'halcyon-large', name: 'Halcyon Large', provider: 'Halcyon', disabled: true },
        { value: 'halcyon-swift', name: 'Halcyon Swift', provider: 'Halcyon' },
        ...Array.from({ length: extraModels }, (_, index) => {
            return {
                value: `local-${index}`,
                name: `Local ${index}`,
                provider: 'Local'
            };
        })
    ]);

    let value = $state('sivir-3.1');
    let effort = $state('high');
    let favorites = $state<string[]>([]);
</script>

<ModelSelector.Root {models} bind:value bind:effort bind:favorites {onValueChange} {onEffortChange}>
    <ModelSelector.Trigger />
    {#if listOnly}
        <ModelSelector.Content>
            <ModelSelector.Panel>
                <ModelSelector.Search />
                <ModelSelector.List />
            </ModelSelector.Panel>
        </ModelSelector.Content>
    {:else}
        <ModelSelector.Content />
    {/if}
</ModelSelector.Root>

<p data-testid="value">{value}</p>
<p data-testid="effort">{effort}</p>
<p data-testid="favorites">{favorites.join(',')}</p>
