<script lang="ts">
    import ChevronDown from '@lucide/svelte/icons/chevron-down';
    import FileCode from '@lucide/svelte/icons/file-code';
    import GitBranch from '@lucide/svelte/icons/git-branch';
    import Mic from '@lucide/svelte/icons/mic';
    import Monitor from '@lucide/svelte/icons/monitor';
    import Plus from '@lucide/svelte/icons/plus';
    import Shield from '@lucide/svelte/icons/shield';
    import Trash2 from '@lucide/svelte/icons/trash-2';
    import { Button } from '@sivir-ui/svelte/components/button';
    import type { ComposerMention, ComposerStatus } from '@sivir-ui/svelte/components/composer';
    import * as Composer from '@sivir-ui/svelte/components/composer';
    import * as DropdownMenu from '@sivir-ui/svelte/components/dropdown-menu';
    import * as Gauge from '@sivir-ui/svelte/components/gauge';
    import { onDestroy } from 'svelte';

    let {
        generating = $bindable(false),
        status = 'idle',
        disabled = false,
        allowEmpty = false,
        submitOnEnter = true
    }: {
        generating?: boolean;
        status?: ComposerStatus;
        disabled?: boolean;
        allowEmpty?: boolean;
        submitOnEnter?: boolean;
    } = $props();

    const files = [
        { name: 'cart.ts', folder: 'src/checkout' },
        { name: 'cart.test.ts', folder: 'src/checkout' },
        { name: 'discounts.ts', folder: 'src/pricing' }
    ];
    const mentions: ComposerMention[] = files.map((file) => {
        return { text: `@${file.name}`, tone: 'info', icon: FileCode };
    });
    const environments = ['Local', 'Worktree'];
    const branches = ['fix/guest-discount', 'main'];
    const permissions = ['Ask first', 'Auto approve'];
    const models = ['Sivir 3.1 High', 'Sivir Mini'];

    let value = $state('Keep the guest discount when carts merge in @cart.ts');
    let queue = $state<{ id: number; text: string }[]>([]);
    let input = $state<HTMLTextAreaElement>();
    let environment = $state(environments[0]);
    let branch = $state(branches[0]);
    let permission = $state(permissions[0]);
    let model = $state(models[0]);
    let nextId = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;

    function respond() {
        clearTimeout(timer);
        generating = true;
        timer = setTimeout(() => {
            generating = queue.length > 0;
            if (generating) {
                queue.shift();
                respond();
            }
        }, 6000);
    }

    function submitPrompt(prompt: string) {
        value = '';
        if (generating) {
            nextId += 1;
            queue.push({ id: nextId, text: prompt });
            return;
        }
        respond();
    }

    function stopResponse() {
        clearTimeout(timer);
        generating = false;
        queue = [];
    }

    function removeQueued(id: number) {
        queue = queue.filter((message) => {
            return message.id !== id;
        });
    }

    function startMention() {
        value = value === '' || value.endsWith(' ') ? `${value}@` : `${value} @`;
        requestAnimationFrame(() => {
            input?.focus();
            input?.setSelectionRange(value.length, value.length);
        });
    }

    onDestroy(() => {
        clearTimeout(timer);
    });
</script>

{#snippet choices(options: string[], current: string, choose: (option: string) => void)}
    <DropdownMenu.Content dynamic>
        <DropdownMenu.RadioGroup value={current} onValueChange={choose}>
            {#each options as option (option)}
                <DropdownMenu.RadioItem value={option}>{option}</DropdownMenu.RadioItem>
            {/each}
        </DropdownMenu.RadioGroup>
    </DropdownMenu.Content>
{/snippet}

<div class="@container w-full max-w-2xl pt-28">
    <Composer.Root
        bind:value
        {generating}
        {status}
        {disabled}
        {allowEmpty}
        onSubmit={submitPrompt}
        onStop={stopResponse}
    >
        {#if queue.length > 0}
            <Composer.Shelf aria-label="Queued messages">
                <Composer.ShelfHeader>
                    <span class="font-label text-foreground">Queued</span>
                    <span class="tabular-nums">{queue.length}</span>
                    <span class="ml-auto">Runs after this turn</span>
                </Composer.ShelfHeader>
                {#each queue as message, index (message.id)}
                    <Composer.ShelfItem>
                        <span class="me-2 text-label text-foreground-muted tabular-nums">
                            {index + 1}
                        </span>
                        {message.text}
                        {#snippet actions()}
                            <Button
                                variant="ghost"
                                size="icon"
                                aria-label="Remove from queue"
                                onclick={() => removeQueued(message.id)}
                            >
                                <Trash2 aria-hidden="true" />
                            </Button>
                        {/snippet}
                    </Composer.ShelfItem>
                {/each}
            </Composer.Shelf>
        {/if}

        <Composer.Menu aria-label="Add context">
            {#each files as file (file.name)}
                <Composer.MenuItem value={file.name} keywords={[file.folder]}>
                    <FileCode aria-hidden="true" />
                    {file.name}
                    <span class="truncate text-label text-foreground-muted">{file.folder}</span>
                </Composer.MenuItem>
            {/each}
        </Composer.Menu>

        <Composer.Card>
            <Composer.Input
                bind:element={input}
                aria-label="Prompt"
                placeholder="Ask anything, @ for files"
                {mentions}
                {submitOnEnter}
            />
            <Composer.Toolbar>
                <Composer.Actions>
                    <Button
                        variant="ghost"
                        size="icon"
                        aria-label="Add context"
                        class="text-foreground-muted hover:text-foreground"
                        onclick={startMention}
                    >
                        <Plus size={18} aria-hidden="true" />
                    </Button>
                </Composer.Actions>
                <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Dictate"
                    class="text-foreground-muted hover:text-foreground"
                >
                    <Mic size={17} aria-hidden="true" />
                </Button>
                <Composer.Submit />
            </Composer.Toolbar>
        </Composer.Card>

        <Composer.Footer>
            <div class="contents @max-md:hidden">
                <DropdownMenu.Root>
                    <DropdownMenu.Trigger variant="ghost" aria-label="Environment">
                        <Monitor aria-hidden="true" />
                        {environment}
                    </DropdownMenu.Trigger>
                    {@render choices(environments, environment, (option) => { environment = option; })}
                </DropdownMenu.Root>
            </div>
            <DropdownMenu.Root>
                <DropdownMenu.Trigger variant="ghost" aria-label="Branch">
                    <GitBranch aria-hidden="true" />
                    <span class="truncate">{branch}</span>
                    <ChevronDown aria-hidden="true" />
                </DropdownMenu.Trigger>
                {@render choices(branches, branch, (option) => { branch = option; })}
            </DropdownMenu.Root>

            <div class="ml-auto flex shrink-0 items-center gap-0.5">
                <DropdownMenu.Root>
                    <DropdownMenu.Trigger variant="ghost" aria-label="Permission">
                        <Shield aria-hidden="true" />
                        <span class="truncate @max-md:sr-only">{permission}</span>
                    </DropdownMenu.Trigger>
                    {@render choices(permissions, permission, (option) => { permission = option; })}
                </DropdownMenu.Root>
                <DropdownMenu.Root>
                    <DropdownMenu.Trigger variant="ghost" aria-label="Model">
                        <span class="truncate">{model}</span>
                        <ChevronDown aria-hidden="true" />
                    </DropdownMenu.Trigger>
                    {@render choices(models, model, (option) => { model = option; })}
                </DropdownMenu.Root>
                <Gauge.Root value={38} size="sm" tone="muted" label="Context used" class="mx-1.5" />
            </div>
        </Composer.Footer>
    </Composer.Root>
</div>
