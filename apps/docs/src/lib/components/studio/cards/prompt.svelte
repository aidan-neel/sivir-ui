<script lang="ts">
    import Plus from '@lucide/svelte/icons/plus';
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Composer from '@sivir-ui/svelte/components/composer';
    import * as ModelSelector from '@sivir-ui/svelte/components/model-selector';
    import { demoModels } from '#lib/demo-models.js';

    let prompt = $state('Turn the onboarding notes into a checklist.');
    let model = $state('claude-opus-5.6');
    let effort = $state('high');

    function clearPrompt() {
        prompt = '';
    }
</script>

<div>
    <Composer.Root bind:value={prompt} onSubmit={clearPrompt}>
        <Composer.Card>
            <Composer.Input aria-label="Prompt" placeholder="Ask for anything…" />
            <Composer.Toolbar>
                <Composer.Actions>
                    <Button
                        variant="ghost"
                        size="icon"
                        aria-label="Add files"
                        class="text-foreground-muted hover:text-foreground"
                    >
                        <Plus size={16} aria-hidden="true" />
                    </Button>
                </Composer.Actions>
                <Composer.Submit />
            </Composer.Toolbar>
        </Composer.Card>
        <Composer.Footer class="justify-end">
            <ModelSelector.Root
                models={demoModels}
                bind:value={model}
                bind:effort
                placement="top-end"
            >
                <ModelSelector.Trigger variant="ghost" />
                <ModelSelector.Content />
            </ModelSelector.Root>
        </Composer.Footer>
    </Composer.Root>
</div>
