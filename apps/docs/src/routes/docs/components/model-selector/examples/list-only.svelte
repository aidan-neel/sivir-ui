<script lang="ts">
    import type { ModelSelectorOption } from '@sivir-ui/svelte/components/model-selector';
    import * as ModelSelector from '@sivir-ui/svelte/components/model-selector';

    const models: ModelSelectorOption[] = [
        { value: 'sivir-3.1', name: 'Sivir 3.1', provider: 'Sivir' },
        { value: 'sivir-mini', name: 'Sivir Mini', provider: 'Sivir' },
        { value: 'halcyon-large', name: 'Halcyon Large', provider: 'Halcyon' },
        { value: 'halcyon-swift', name: 'Halcyon Swift', provider: 'Halcyon' }
    ];

    let value = $state('sivir-mini');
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
