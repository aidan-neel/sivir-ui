<script lang="ts">
    import type { ModelSelectorOption } from '@sivir-ui/svelte/components/model-selector';
    import * as ModelSelector from '@sivir-ui/svelte/components/model-selector';

    const models: ModelSelectorOption[] = [
        { value: 'sivir-3.1', name: 'Sivir 3.1', provider: 'Sivir' },
        { value: 'sivir-mini', name: 'Sivir Mini', provider: 'Sivir' },
        { value: 'halcyon-large', name: 'Halcyon Large', provider: 'Halcyon', disabled: true },
        { value: 'halcyon-swift', name: 'Halcyon Swift', provider: 'Halcyon' }
    ];
    const prices: Record<string, string> = {
        'sivir-3.1': '$3.00',
        'sivir-mini': '$0.40',
        'halcyon-large': 'Team plan',
        'halcyon-swift': '$0.25'
    };

    let value = $state('sivir-3.1');
</script>

<ModelSelector.Root {models} bind:value>
    <ModelSelector.Trigger />
    <ModelSelector.Content>
        <ModelSelector.Panel class="w-72">
            <ModelSelector.Search />
            <ModelSelector.List>
                {#snippet children({ groups })}
                    {#each groups as group (group.label)}
                        <ModelSelector.Group heading={group.label}>
                            {#each group.models as option (option.value)}
                                <ModelSelector.Item value={option.value}>
                                    {#snippet children({ model, selected })}
                                        <span class={selected ? 'font-label' : undefined}>
                                            {model.name}
                                        </span>
                                        <span class="ml-auto text-foreground-muted tabular-nums">
                                            {prices[model.value]}
                                        </span>
                                    {/snippet}
                                </ModelSelector.Item>
                            {/each}
                        </ModelSelector.Group>
                    {/each}
                    <ModelSelector.Empty />
                {/snippet}
            </ModelSelector.List>
        </ModelSelector.Panel>
    </ModelSelector.Content>
</ModelSelector.Root>
