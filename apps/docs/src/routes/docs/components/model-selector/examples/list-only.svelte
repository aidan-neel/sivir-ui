<script lang="ts">
    import type { ModelSelectorOption } from '@sivir-ui/svelte/components/model-selector';
    import * as ModelSelector from '@sivir-ui/svelte/components/model-selector';

    const models: ModelSelectorOption[] = [
        { value: 'claude-opus-5.6', name: 'Claude Opus 5.6', provider: 'Anthropic' },
        { value: 'claude-sonnet-5.6', name: 'Claude Sonnet 5.6', provider: 'Anthropic' },
        { value: 'gpt-6.3-astra', name: 'GPT 6.3 Astra', provider: 'OpenAI' },
        { value: 'gemini-helium', name: 'Gemini Helium', provider: 'Google' }
    ];

    let value = $state('claude-sonnet-5.6');
</script>

<ModelSelector.Root {models} bind:value>
    <ModelSelector.Trigger />
    <ModelSelector.Content>
        <ModelSelector.Panel class="w-64">
            <ModelSelector.Search />
            <ModelSelector.List />
        </ModelSelector.Panel>
    </ModelSelector.Content>
</ModelSelector.Root>
