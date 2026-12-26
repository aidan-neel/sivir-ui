<script lang="ts">
    import * as Composer from '@sivir-ui/svelte/components/composer';
    import type { ModelSelectorOption } from '@sivir-ui/svelte/components/model-selector';
    import * as ModelSelector from '@sivir-ui/svelte/components/model-selector';
    import { ClaudeLogo, GeminiLogo, OpenAILogo } from '#lib/logos/index.js';

    const efforts = [
        { value: 'low', label: 'Low' },
        { value: 'medium', label: 'Medium' },
        { value: 'high', label: 'High' }
    ];
    const models: ModelSelectorOption[] = [
        {
            value: 'claude-opus-5.6',
            name: 'Claude Opus 5.6',
            provider: 'Anthropic',
            icon: ClaudeLogo,
            efforts
        },
        {
            value: 'claude-sonnet-5.6',
            name: 'Claude Sonnet 5.6',
            provider: 'Anthropic',
            icon: ClaudeLogo,
            efforts
        },
        {
            value: 'gpt-6.3-astra',
            name: 'GPT 6.3 Astra',
            provider: 'OpenAI',
            icon: OpenAILogo,
            efforts
        },
        {
            value: 'gemini-helium',
            name: 'Gemini Helium',
            provider: 'Google',
            icon: GeminiLogo,
            efforts
        }
    ];

    let prompt = $state('');
    let model = $state('claude-opus-5.6');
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
