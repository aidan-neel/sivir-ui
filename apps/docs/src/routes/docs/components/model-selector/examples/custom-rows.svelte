<script lang="ts">
    import type { ModelSelectorOption } from '@sivir-ui/svelte/components/model-selector';
    import * as ModelSelector from '@sivir-ui/svelte/components/model-selector';

    const models: ModelSelectorOption[] = [
        { value: 'claude-opus-5.6', name: 'Claude Opus 5.6', provider: 'Anthropic' },
        { value: 'claude-sonnet-5.6', name: 'Claude Sonnet 5.6', provider: 'Anthropic' },
        { value: 'gpt-6.3-astra', name: 'GPT 6.3 Astra', provider: 'OpenAI', disabled: true },
        { value: 'gpt-6-luna', name: 'GPT 6 Luna', provider: 'OpenAI' }
    ];
    const rates: Record<string, string> = {
        'claude-opus-5.6': '4 credits',
        'claude-sonnet-5.6': '2 credits',
        'gpt-6.3-astra': 'Team plan',
        'gpt-6-luna': '1 credit'
    };

    let value = $state('claude-opus-5.6');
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
                                            {rates[model.value]}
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
