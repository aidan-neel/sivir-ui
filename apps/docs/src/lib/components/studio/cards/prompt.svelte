<script lang="ts">
    import Plus from '@lucide/svelte/icons/plus';
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Composer from '@sivir-ui/svelte/components/composer';
    import * as Select from '@sivir-ui/svelte/components/select';

    const models = ['Sivir 3.1', 'Sivir Mini'];

    let prompt = $state('Turn the onboarding notes into a checklist.');
    let model = $state('Sivir 3.1');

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
            <Select.Root bind:value={model}>
                <Select.Trigger variant="ghost" class="w-auto" aria-label="Model">
                    {model}
                </Select.Trigger>
                <Select.Content dynamic>
                    {#each models as option (option)}
                        <Select.Item value={option}>{option}</Select.Item>
                    {/each}
                </Select.Content>
            </Select.Root>
        </Composer.Footer>
    </Composer.Root>
</div>
