<script lang="ts">
    import Bot from '@lucide/svelte/icons/bot';
    import ChevronDown from '@lucide/svelte/icons/chevron-down';
    import FileCode from '@lucide/svelte/icons/file-code';
    import GitBranch from '@lucide/svelte/icons/git-branch';
    import MessagesSquare from '@lucide/svelte/icons/messages-square';
    import Mic from '@lucide/svelte/icons/mic';
    import Monitor from '@lucide/svelte/icons/monitor';
    import Paperclip from '@lucide/svelte/icons/paperclip';
    import Plus from '@lucide/svelte/icons/plus';
    import Shield from '@lucide/svelte/icons/shield';
    import Sparkles from '@lucide/svelte/icons/sparkles';
    import Trash2 from '@lucide/svelte/icons/trash-2';
    import * as Attachment from '@sivir-ui/svelte/components/attachment';
    import { Button } from '@sivir-ui/svelte/components/button';
    import type {
        ComposerContextVariant,
        ComposerMention,
        ComposerStatus,
        ComposerVoiceStatus
    } from '@sivir-ui/svelte/components/composer';
    import * as Composer from '@sivir-ui/svelte/components/composer';
    import * as DropdownMenu from '@sivir-ui/svelte/components/dropdown-menu';
    import * as ModelSelector from '@sivir-ui/svelte/components/model-selector';
    import { Shortcut } from '@sivir-ui/svelte/components/shortcut';
    import { onDestroy } from 'svelte';
    import { demoModels as models } from '#lib/demo-models.js';

    let {
        generating = $bindable(false),
        status = 'idle',
        disabled = false,
        allowEmpty = false,
        submitOnEnter = true,
        contextVariant = 'ring'
    }: {
        generating?: boolean;
        status?: ComposerStatus;
        disabled?: boolean;
        allowEmpty?: boolean;
        submitOnEnter?: boolean;
        contextVariant?: ComposerContextVariant;
    } = $props();

    const references = [
        { kind: 'Files', name: 'cart.ts', detail: 'src/checkout', icon: FileCode },
        { kind: 'Files', name: 'cart.test.ts', detail: 'src/checkout', icon: FileCode },
        { kind: 'Files', name: 'discounts.ts', detail: 'src/pricing', icon: FileCode },
        { kind: 'Agents', name: 'reviewer', detail: 'Reads the diff for bugs', icon: Bot },
        { kind: 'Agents', name: 'tester', detail: 'Runs and repairs tests', icon: Bot },
        { kind: 'Threads', name: 'guest-checkout', detail: 'Yesterday', icon: MessagesSquare },
        { kind: 'Threads', name: 'pricing-rules', detail: 'Monday', icon: MessagesSquare }
    ];
    const skills = [
        { name: 'review', summary: 'Check the current changes for bugs' },
        { name: 'write-tests', summary: 'Cover the changed code' }
    ];
    const mentions: ComposerMention[] = [
        ...references.map((reference) => {
            return { text: `@${reference.name}`, tone: 'info' as const, icon: reference.icon };
        }),
        ...skills.map((skill) => {
            return { text: `/${skill.name}`, tone: 'neutral' as const };
        })
    ];
    const contexts = [
        { kind: 'Agents', icon: Bot },
        { kind: 'Threads', icon: MessagesSquare },
        { kind: 'Files', icon: FileCode }
    ];
    const environments = ['Local', 'Worktree'];
    const branches = ['fix/guest-discount', 'main'];
    const permissions = ['Ask first', 'Auto approve'];
    const speech = 'Add a test for an expired code and show the reason in the cart summary.'.split(
        ' '
    );

    let value = $state('Keep the guest discount when carts merge in @cart.ts');
    let queue = $state<{ id: number; text: string }[]>([]);
    let input = $state<HTMLTextAreaElement>();
    let environment = $state(environments[0]);
    let branch = $state(branches[0]);
    let permission = $state(permissions[0]);
    let model = $state('claude-opus-5.6');
    let effort = $state('high');
    let favorites = $state<string[]>([]);
    let attachments = $state<File[]>([]);
    let upload = $state<HTMLButtonElement | HTMLAnchorElement>();
    let kind = $state<string>();
    let voice = $state<ComposerVoiceStatus>('idle');
    let level = $state(0);
    let interim = $state('');
    let conversation = $state(246_000);
    let compacting = $state(false);
    let nextId = 0;
    let draft = '';
    let timer: ReturnType<typeof setTimeout> | undefined;
    let listener: ReturnType<typeof setInterval> | undefined;
    let compactor: ReturnType<typeof setTimeout> | undefined;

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
        attachments = [];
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

    function startMention(trigger: '@' | '/', only?: string) {
        kind = only;
        value = value === '' || value.endsWith(' ') ? `${value}${trigger}` : `${value} ${trigger}`;
        requestAnimationFrame(() => {
            input?.focus();
            input?.setSelectionRange(value.length, value.length);
        });
    }

    function showEveryKind(event: KeyboardEvent) {
        if (event.key === '@') {
            kind = undefined;
        }
    }

    /** Stands in for a microphone and a transcription service. */
    function dictate() {
        let tick = 0;

        draft = value.trimEnd();
        voice = 'starting';
        listener = setInterval(() => {
            tick += 1;
            if (tick < 8) {
                return;
            }

            const heard = Math.min(Math.floor((tick - 8) / 3), speech.length);
            const settled = heard === speech.length ? heard : heard - (heard % 4);

            voice = 'listening';
            level =
                heard < speech.length
                    ? 0.15 + Math.random() * 0.75 * Math.abs(Math.sin(tick / 4))
                    : 0;
            value = [draft, ...speech.slice(0, settled)].filter(Boolean).join(' ');
            interim = speech.slice(settled, heard).join(' ');
        }, 100);
    }

    function finishDictation() {
        clearInterval(listener);
        voice = 'finishing';
        listener = setInterval(() => {
            clearInterval(listener);
            value = [value, interim].filter(Boolean).join(' ');
            interim = '';
            voice = 'idle';
        }, 700);
    }

    function cancelDictation() {
        clearInterval(listener);
        value = draft;
        interim = '';
        voice = 'idle';
    }

    function compact() {
        compacting = true;
        compactor = setTimeout(() => {
            conversation = 24_000;
            compacting = false;
        }, 2000);
    }

    onDestroy(() => {
        clearTimeout(timer);
        clearInterval(listener);
        clearTimeout(compactor);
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

<Attachment.Root bind:files={attachments} class="@container w-full max-w-2xl">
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
            {#each references as reference (reference.name)}
                {#if !kind || reference.kind === kind}
                    <Composer.MenuItem value={reference.name} keywords={[reference.detail]}>
                        <reference.icon aria-hidden="true" />
                        {reference.name}
                        <span class="truncate text-label text-foreground-muted">
                            {reference.detail}
                        </span>
                    </Composer.MenuItem>
                {/if}
            {/each}
        </Composer.Menu>
        <Composer.Menu trigger="/" aria-label="Skills">
            {#each skills as skill (skill.name)}
                <Composer.MenuItem value={skill.name}>
                    {skill.name}
                    <span class="truncate text-label text-foreground-muted">{skill.summary}</span>
                </Composer.MenuItem>
            {/each}
        </Composer.Menu>

        <Composer.Card>
            <Attachment.List />
            <Composer.Input
                bind:element={input}
                aria-label="Prompt"
                placeholder="Ask anything, @ for files"
                {mentions}
                {submitOnEnter}
                onkeydown={showEveryKind}
            />
            <Composer.Toolbar>
                <Composer.Actions>
                    <Attachment.Trigger bind:element={upload} class="hidden" />
                    <DropdownMenu.Root placement="top-start">
                        <DropdownMenu.Trigger
                            variant="ghost"
                            size="icon"
                            aria-label="Add context"
                            class="text-foreground-muted hover:text-foreground"
                        >
                            <Plus size={18} aria-hidden="true" />
                        </DropdownMenu.Trigger>
                        <DropdownMenu.Content class="min-w-52">
                            <DropdownMenu.Item callback={() => upload?.click()}>
                                <span class="flex items-center gap-2.5">
                                    <Paperclip aria-hidden="true" class="text-foreground-muted" />
                                    Upload attachment
                                </span>
                            </DropdownMenu.Item>
                            <DropdownMenu.Item callback={() => startMention('/')}>
                                <span class="flex items-center gap-2.5">
                                    <Sparkles aria-hidden="true" class="text-foreground-muted" />
                                    Skills
                                </span>
                                <Shortcut shortcut="/" />
                            </DropdownMenu.Item>
                            <DropdownMenu.Separator />
                            {#each contexts as context (context.kind)}
                                <DropdownMenu.Item callback={() => startMention('@', context.kind)}>
                                    <span class="flex items-center gap-2.5">
                                        <context.icon
                                            aria-hidden="true"
                                            class="text-foreground-muted"
                                        />
                                        {context.kind}
                                    </span>
                                </DropdownMenu.Item>
                            {/each}
                        </DropdownMenu.Content>
                    </DropdownMenu.Root>
                </Composer.Actions>
                <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Dictate"
                    {disabled}
                    onclick={dictate}
                    class="text-foreground-muted hover:text-foreground"
                >
                    <Mic size={17} aria-hidden="true" />
                </Button>
                <Composer.Submit />
            </Composer.Toolbar>
            <Composer.Voice
                status={voice}
                {level}
                {interim}
                onFinish={finishDictation}
                onCancel={cancelDictation}
            />
        </Composer.Card>

        <Composer.Footer>
            <div class="contents @max-md:hidden">
                <DropdownMenu.Root placement="top-start">
                    <DropdownMenu.Trigger variant="ghost" aria-label="Environment">
                        <Monitor aria-hidden="true" />
                        <span class="truncate">{environment}</span>
                    </DropdownMenu.Trigger>
                    {@render choices(environments, environment, (option) => { environment = option; })}
                </DropdownMenu.Root>
            </div>
            <DropdownMenu.Root placement="top-start">
                <DropdownMenu.Trigger variant="ghost" aria-label="Branch">
                    <GitBranch aria-hidden="true" />
                    <span class="truncate @max-md:sr-only">{branch}</span>
                    <ChevronDown aria-hidden="true" />
                </DropdownMenu.Trigger>
                {@render choices(branches, branch, (option) => { branch = option; })}
            </DropdownMenu.Root>

            <div class="ml-auto flex shrink-0 items-center gap-0.5">
                <DropdownMenu.Root placement="top-end">
                    <DropdownMenu.Trigger variant="ghost" aria-label="Permission">
                        <Shield aria-hidden="true" />
                        <span class="truncate @max-md:sr-only">{permission}</span>
                    </DropdownMenu.Trigger>
                    {@render choices(permissions, permission, (option) => { permission = option; })}
                </DropdownMenu.Root>
                <ModelSelector.Root
                    {models}
                    bind:value={model}
                    bind:effort
                    bind:favorites
                    placement="top-end"
                >
                    <ModelSelector.Trigger variant="ghost" />
                    <ModelSelector.Content />
                </ModelSelector.Root>
                <Composer.Context
                    variant={contextVariant}
                    segments={[
                        { label: 'Conversation', tokens: conversation },
                        { label: 'Files', tokens: 92_000 },
                        { label: 'Tools', tokens: 38_000 },
                        { label: 'Instructions', tokens: 5_000 }
                    ]}
                    limit={1_000_000}
                    compactAt={800_000}
                    {compacting}
                    onCompact={compact}
                />
            </div>
        </Composer.Footer>
    </Composer.Root>
</Attachment.Root>
