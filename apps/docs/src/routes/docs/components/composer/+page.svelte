<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import type {
        ComposerContextVariant,
        ComposerStatus
    } from '@sivir-ui/svelte/components/composer';
    import { Shortcut } from '@sivir-ui/svelte/components/shortcut';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { getComponentDocMeta } from '#lib/component-docs.js';
    import {
        ComponentPreview,
        DocsSection,
        DocsSubsection,
        InstallCommand,
        PropGroup,
        PropRow,
        PropSegmented,
        PropSwitch
    } from '#lib/components/docs/index.js';

    import ContextCustom from './examples/context-custom.svelte';
    import ContextCustomSrc from './examples/context-custom.svelte?raw';
    import ContextEdge from './examples/context-edge.svelte';
    import ContextEdgeSrc from './examples/context-edge.svelte?raw';
    import Hero from './examples/hero.svelte';
    import Idle from './examples/idle.svelte';
    import IdleSrc from './examples/idle.svelte?raw';
    import Mentions from './examples/mentions.svelte';
    import MentionsSrc from './examples/mentions.svelte?raw';
    import Queue from './examples/queue.svelte';
    import QueueSrc from './examples/queue.svelte?raw';
    import ErrorExample from './examples/state-error.svelte';
    import ErrorSrc from './examples/state-error.svelte?raw';
    import Submitting from './examples/submitting.svelte';
    import SubmittingSrc from './examples/submitting.svelte?raw';
    import Voice from './examples/voice.svelte';
    import VoiceSrc from './examples/voice.svelte?raw';
    import {
        type ComposerSettings,
        changedComposerProps,
        composerCode,
        composerDefaults
    } from './playground/playground';

    type Option<T extends string> = {
        value: T;
        label: string;
    };

    const meta = getComponentDocMeta('composer');

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import * as Composer from '@sivir-ui/svelte/components/composer';

    let value = $state('');

    async function sendPrompt(prompt: string) {
        await fetch('/api/chat', { method: 'POST', body: JSON.stringify({ prompt }) });
        value = '';
    }
<\/script>

<Composer.Root bind:value onSubmit={sendPrompt}>
    <Composer.Card>
        <Composer.Input placeholder="Ask about this repository..." />
        <Composer.Toolbar>
            <Composer.Actions>
                <!-- Attach or add context -->
            </Composer.Actions>
            <Composer.Submit />
        </Composer.Toolbar>
    </Composer.Card>
    <Composer.Footer>
        <!-- Model, branch, or permission settings -->
    </Composer.Footer>
</Composer.Root>`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.

    const statusOptions: Option<ComposerStatus>[] = [
        {
            value: 'idle',
            label: 'Idle'
        },
        {
            value: 'submitting',
            label: 'Submitting'
        },
        {
            value: 'error',
            label: 'Error'
        }
    ];

    const contextOptions: Option<ComposerContextVariant>[] = [
        {
            value: 'ring',
            label: 'Ring'
        },
        {
            value: 'edge',
            label: 'Edge'
        }
    ];

    let settings = $state<ComposerSettings>({
        ...composerDefaults
    });

    const heroCode = $derived(composerCode(settings));
    const changed = $derived(changedComposerProps(settings));
</script>

{#snippet heroProps()}
    <PropGroup title="State">
        <PropRow label="Status">
            <PropSegmented
                label="Status"
                size="sm"
                options={statusOptions}
                bind:value={settings.status}
            />
        </PropRow>
        <PropSwitch label="Generating" bind:checked={settings.generating} />
        <PropSwitch label="Disabled" bind:checked={settings.disabled} />
    </PropGroup>
    <PropGroup title="Appearance">
        <PropRow label="Context">
            <PropSegmented
                label="Context"
                size="sm"
                options={contextOptions}
                bind:value={settings.contextVariant}
            />
        </PropRow>
    </PropGroup>
    <PropGroup title="Behavior">
        <PropSwitch label="Allow empty" bind:checked={settings.allowEmpty} />
        <PropSwitch label="Submit on Enter" bind:checked={settings.submitOnEnter} />
    </PropGroup>
{/snippet}

<svelte:head>
    <title>{meta.pageTitle}</title>
    <meta name="description" content={meta.summary} />
</svelte:head>

<div data-docs-page class="flex flex-col gap-16">
    <div class="flex flex-col gap-8">
        <header>
            <Typography.H1>{meta.title}</Typography.H1>

            <Typography.Text variant="lead" class="mt-2 max-w-[60ch]">
                The prompt input for an agent. It grows with its text, adds files and skills as you
                type, takes dictation, and shows how much of the model's context is used.
            </Typography.Text>
        </header>

        <section id="hero" class="scroll-mt-20">
            <ComponentPreview code={heroCode} props={heroProps} {changed}>
                <Hero
                    bind:generating={settings.generating}
                    status={settings.status}
                    disabled={settings.disabled}
                    allowEmpty={settings.allowEmpty}
                    submitOnEnter={settings.submitOnEnter}
                    contextVariant={settings.contextVariant}
                />
            </ComponentPreview>
        </section>
    </div>

    <DocsSection id="installation" title="Installation">
        <InstallCommand slug={meta.slug} />
    </DocsSection>

    <DocsSection id="usage" title="Usage">
        <Typography.Text variant="supporting">
            <Typography.InlineCode>onSubmit</Typography.InlineCode>
            is required, and empty prompts are not submitted unless you set
            <Typography.InlineCode>allowEmpty</Typography.InlineCode>. While an async
            <Typography.InlineCode>onSubmit</Typography.InlineCode>
            runs, the input is read-only and Submit shows a pending state; pass
            <Typography.InlineCode>generating</Typography.InlineCode>
            and
            <Typography.InlineCode>onStop</Typography.InlineCode>
            to show the stop button while a response streams. <Shortcut shortcut="enter" /> submits
            and
            <Shortcut shortcut="shift+enter" />
            inserts a new line unless you set
            <Typography.InlineCode>{'submitOnEnter={false}'}</Typography.InlineCode>
            on Input. To accept files, wrap Root in
            <Typography.InlineCode>Attachment.Root</Typography.InlineCode>
            and place <Typography.InlineCode>Attachment.List</Typography.InlineCode> directly before
            Input, or directly before Card with
            <Typography.InlineCode>variant="tuck"</Typography.InlineCode>.
        </Typography.Text>
        <Typography.Text variant="supporting">
            Card is the bordered input and holds Input and Toolbar. Shelf and Menu go before it, and
            Footer goes after it. Footer gives every
            <Typography.InlineCode>ghost</Typography.InlineCode>
            button, Select, Dropdown Menu, and Model Selector trigger the same quiet style. Leave
            out any part you do not need.
        </Typography.Text>
        <Typography.Text variant="supporting">
            The + button in the example above is a Dropdown Menu. Upload opens the file picker, and
            the other items type <Typography.InlineCode>/</Typography.InlineCode> or
            <Typography.InlineCode>@</Typography.InlineCode>
            into the prompt, which opens the matching Menu.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </DocsSection>

    <DocsSection id="examples" title="Examples">
        <DocsSubsection id="idle" title="Idle">
            <Typography.Text variant="supporting">
                A prompt ready to send, using only Card, Input, and Toolbar.
            </Typography.Text>
            <ComponentPreview code={IdleSrc}>
                <Idle />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="queue" title="Queue">
            <Typography.Text variant="supporting">
                While <Typography.InlineCode>generating</Typography.InlineCode> is true, Submit
                stops the response, or queues the message once there is text. Show what is waiting
                in Shelf. The controls in a ShelfItem's
                <Typography.InlineCode>actions</Typography.InlineCode>
                snippet appear on hover and focus.
            </Typography.Text>
            <ComponentPreview code={QueueSrc} refreshable>
                <Queue />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="mentions" title="Mentions and skills">
            <Typography.Text variant="supporting">
                Menu opens when its
                <Typography.InlineCode>trigger</Typography.InlineCode>
                starts a word, and filters its items as you type. Place it directly before Card.
                Text listed in the
                <Typography.InlineCode>mentions</Typography.InlineCode>
                prop on Input is shown as a chip, and the value stays plain text. Backspace selects
                a whole chip before deleting it. To load results yourself, set
                <Typography.InlineCode>{'filter={false}'}</Typography.InlineCode>
                and use
                <Typography.InlineCode>onQueryChange</Typography.InlineCode>.
            </Typography.Text>
            <ComponentPreview code={MentionsSrc}>
                <Mentions />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="voice" title="Voice">
            <Typography.Text variant="supporting">
                Place Voice in Card after Toolbar. While
                <Typography.InlineCode>status</Typography.InlineCode>
                is anything but <Typography.InlineCode>idle</Typography.InlineCode>, it takes the
                toolbar's place and the input is read-only. Voice does not record or transcribe:
                pass the microphone's loudness as
                <Typography.InlineCode>level</Typography.InlineCode>, append settled words to the
                value, and pass words that may still change as
                <Typography.InlineCode>interim</Typography.InlineCode>.
                <Shortcut shortcut="enter" />
                finishes and <Shortcut shortcut="escape" /> cancels.
            </Typography.Text>
            <Typography.Text variant="supporting">
                This example uses your microphone and the browser's speech recognition. Some
                browsers, such as Chrome, send the audio to their own server.
            </Typography.Text>
            <ComponentPreview code={VoiceSrc}>
                <Voice />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="context" title="Context">
            <Typography.Text variant="supporting">
                Context goes in Footer. By default it is a ring that opens a card with the
                breakdown. With
                <Typography.InlineCode>variant="edge"</Typography.InlineCode>
                the card's bottom border fills up instead. Rest the pointer on that border to see
                the breakdown, or click it to keep the breakdown open. Pass
                <Typography.InlineCode>onCompact</Typography.InlineCode>
                to show the Compact button, and set
                <Typography.InlineCode>compacting</Typography.InlineCode>
                while it runs. Past
                <Typography.InlineCode>compactAt</Typography.InlineCode>, or 80% of the limit
                without it, the meter turns to a warning.
            </Typography.Text>
            <ComponentPreview code={ContextEdgeSrc} refreshable>
                <ContextEdge />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="context-custom" title="Custom context card">
            <Typography.Text variant="supporting">
                Compose the trigger and card yourself to leave parts out. ContextTotal, ContextBar,
                ContextLegend, ContextStatus, and ContextCompact read the same numbers.
            </Typography.Text>
            <ComponentPreview code={ContextCustomSrc}>
                <ContextCustom />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="submitting" title="Submitting">
            <Typography.Text variant="supporting">
                <Typography.InlineCode>status="submitting"</Typography.InlineCode>
                makes the input read-only, and Submit stops the response.
            </Typography.Text>
            <ComponentPreview code={SubmittingSrc}>
                <Submitting />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="error" title="Error">
            <Typography.Text variant="supporting">
                <Typography.InlineCode>status="error"</Typography.InlineCode>
                shows “Message could not be sent.” above the form.
            </Typography.Text>
            <ComponentPreview code={ErrorSrc} refreshable>
                <ErrorExample />
            </ComponentPreview>
        </DocsSubsection>
    </DocsSection>
</div>
