<script lang="ts">
    import Bird from '@lucide/svelte/icons/bird';
    import Hexagon from '@lucide/svelte/icons/hexagon';
    import * as Composer from '@sivir-ui/svelte/components/composer';
    import type { ModelSelectorOption } from '@sivir-ui/svelte/components/model-selector';
    import * as ModelSelector from '@sivir-ui/svelte/components/model-selector';

    const efforts = [
        { value: 'low', label: 'Low' },
        { value: 'medium', label: 'Medium' },
        { value: 'high', label: 'High' }
    ];
    const models: ModelSelectorOption[] = [
        { value: 'sivir-3.1', name: 'Sivir 3.1', provider: 'Sivir', icon: Hexagon, efforts },
        { value: 'sivir-mini', name: 'Sivir Mini', provider: 'Sivir', icon: Hexagon },
        { value: 'halcyon-large', name: 'Halcyon Large', provider: 'Halcyon', icon: Bird, efforts },
        { value: 'halcyon-swift', name: 'Halcyon Swift', provider: 'Halcyon', icon: Bird }
    ];

    let prompt = $state('');
    let model = $state('sivir-3.1');
    let effort = $state('medium');

    function sendPrompt() {
        prompt = '';
    }
</script>

<div class="w-full max-w-xl">
    <Composer.Root bind:value={prompt} onSubmit={sendPrompt}>
        <Composer.Card>
            <Composer.Input aria-label="Prompt" placeholder="Ask about this repository" />
            <Composer.Toolbar>
                <Composer.Actions />
                <Composer.Submit />
            </Composer.Toolbar>
        </Composer.Card>
        <Composer.Footer class="justify-end">
            <ModelSelector.Root {models} bind:value={model} bind:effort placement="top-end">
                <ModelSelector.Trigger variant="ghost" />
                <ModelSelector.Content />
            </ModelSelector.Root>
        </Composer.Footer>
    </Composer.Root>
</div>
