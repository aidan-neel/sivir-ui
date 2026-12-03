<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import type { ComposerStatus } from '@sivir-ui/svelte/components/composer';
    import { Shortcut } from '@sivir-ui/svelte/components/shortcut';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { getComponentDocMeta } from '#lib/component-docs.js';
    import DocsPager from '#lib/components/docs/docs-pager.svelte';
    import {
        ComponentPreview,
        InstallCommand,
        PropGroup,
        PropRow,
        PropSegmented,
        PropSwitch
    } from '#lib/components/docs/index.js';

    import Hero from './examples/hero.svelte';
    import Idle from './examples/idle.svelte';
    import IdleSrc from './examples/idle.svelte?raw';
    import ErrorExample from './examples/state-error.svelte';
    import ErrorSrc from './examples/state-error.svelte?raw';
    import Submitting from './examples/submitting.svelte';
    import SubmittingSrc from './examples/submitting.svelte?raw';
    import {
        type ComposerSettings,
        type ComposerToolbarVariant,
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
    <Composer.Input placeholder="Ask about this repository..." />
    <Composer.Toolbar>
        <Composer.Actions>
            <!-- Attachment, model, or permission controls -->
        </Composer.Actions>
        <Composer.Submit />
    </Composer.Toolbar>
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

    const toolbarOptions: Option<ComposerToolbarVariant>[] = [
        {
            value: 'chrome',
            label: 'Chrome'
        },
        {
            value: 'inset',
            label: 'Inset'
        }
    ];

    let settings = $state<ComposerSettings>({
        ...composerDefaults
    });

    const heroCode = $derived(composerCode(settings));
    const changed = $derived(changedComposerProps(settings));
</script>

{#snippet heroProps()}
    <PropGroup title="Appearance">
        <PropRow label="Toolbar">
            <PropSegmented label="Toolbar" options={toolbarOptions} bind:value={settings.toolbar} />
        </PropRow>
    </PropGroup>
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
    <PropGroup title="Behavior">
        <PropSwitch label="Allow empty" bind:checked={settings.allowEmpty} />
        <PropSwitch label="Submit on Enter" bind:checked={settings.submitOnEnter} />
    </PropGroup>
{/snippet}

<svelte:head>
    <title>{meta.pageTitle}</title>
    <meta name="description" content={meta.summary} />
</svelte:head>

<div data-docs-page class="flex flex-col gap-10">
    <header class="flex items-start justify-between gap-4">
        <div>
            <Typography.H1>{meta.title}</Typography.H1>

            <Typography.Text variant="lead" class="mt-2 max-w-2xl">
                The input grows with its text. While a response generates, the submit button becomes
                a stop button, or a queue button once the user starts typing again.
            </Typography.Text>
        </div>
        <DocsPager />
    </header>

    <section id="hero" class="scroll-mt-20 flex flex-col gap-4">
        <ComponentPreview code={heroCode} props={heroProps} {changed}>
            <Hero
                bind:generating={settings.generating}
                status={settings.status}
                disabled={settings.disabled}
                allowEmpty={settings.allowEmpty}
                submitOnEnter={settings.submitOnEnter}
                toolbar={settings.toolbar}
            />
        </ComponentPreview>
    </section>

    <section id="installation" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Installation</Typography.H2>
        <InstallCommand command={meta.install.cli} />
    </section>

    <section id="usage" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Usage</Typography.H2>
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
            Input.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </section>

    <!-- ─── Examples ──────────────────────────────────────────────── -->
    <section id="examples" class="scroll-mt-20 flex flex-col gap-10">
        <Typography.H2 class="docs-section-heading">Examples</Typography.H2>

        <div id="idle" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Idle</Typography.H3>
            <Typography.Text variant="supporting">
                A prompt ready to send with the default toolbar.
            </Typography.Text>
            <ComponentPreview code={IdleSrc}>
                <Idle />
            </ComponentPreview>
        </div>

        <div id="submitting" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Submitting</Typography.H3>
            <Typography.Text variant="supporting">
                <Typography.InlineCode>status="submitting"</Typography.InlineCode>
                makes the input read-only and shows the pending state.
            </Typography.Text>
            <ComponentPreview code={SubmittingSrc}>
                <Submitting />
            </ComponentPreview>
        </div>

        <div id="error" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Error</Typography.H3>
            <Typography.Text variant="supporting">
                <Typography.InlineCode>status="error"</Typography.InlineCode>
                shows “Message could not be sent.” above the form.
            </Typography.Text>
            <ComponentPreview code={ErrorSrc} refreshable>
                <ErrorExample />
            </ComponentPreview>
        </div>
    </section>
</div>
