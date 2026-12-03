<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { getComponentDocMeta } from '#lib/component-docs.js';
    import DocsPager from '#lib/components/docs/docs-pager.svelte';
    import {
        ComponentPreview,
        InstallCommand,
        PreviewMorph,
        PropGroup,
        PropRow,
        PropSegmented,
        PropSwitch
    } from '#lib/components/docs/index.js';
    import Actions from './examples/actions.svelte';
    import ActionsSrc from './examples/actions.svelte?raw';
    import Failed from './examples/failed.svelte';
    import FailedSrc from './examples/failed.svelte?raw';
    import Hero from './examples/hero.svelte';
    import {
        changedMessageProps,
        type MessagePlaygroundStatus,
        type MessageSettings,
        messageCode,
        messageDefaults
    } from './playground/playground';

    const meta = getComponentDocMeta('message');

    const statusOptions: {
        value: MessagePlaygroundStatus;
        label: string;
    }[] = [
        {
            value: 'idle',
            label: 'Idle'
        },
        {
            value: 'error',
            label: 'Error'
        }
    ];

    let settings = $state<MessageSettings>({
        ...messageDefaults
    });

    const heroCode = $derived(messageCode(settings));
    const changed = $derived(changedMessageProps(settings));
    const morphKey = $derived(
        [settings.status, settings.name, settings.timestamp, settings.avatar].join('-')
    );

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import { CopyButton } from '@sivir-ui/svelte/components/copy-button';
    import * as Message from '@sivir-ui/svelte/components/message';

    const reply = 'I found three sources that agree on the release date.';
<\/script>

<Message.Root from="assistant" status="idle">
    <Message.Content>{reply}</Message.Content>
    <Message.Actions aria-label="Assistant response actions">
        <CopyButton text={reply} label="Copy response" />
    </Message.Actions>
</Message.Root>`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
</script>

{#snippet messageProps()}
    <PropGroup title="Metadata">
        <PropSwitch label="Name" bind:checked={settings.name} />
        <PropSwitch label="Timestamp" bind:checked={settings.timestamp} />
        <PropSwitch label="Avatar" bind:checked={settings.avatar} />
    </PropGroup>
    <PropGroup title="Assistant">
        <PropRow label="Status">
            <PropSegmented
                label="Status"
                size="sm"
                options={statusOptions}
                bind:value={settings.status}
            />
        </PropRow>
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
                User messages sit right-aligned in a tinted bubble, assistant text runs full width,
                and system notes are centered and muted. Name, timestamp, and avatar are optional.
            </Typography.Text>
        </div>
        <DocsPager />
    </header>

    <section id="hero" class="scroll-mt-20 flex flex-col gap-4">
        <ComponentPreview code={heroCode} props={messageProps} {changed}>
            <PreviewMorph key={morphKey}>
                <div class="w-[min(42rem,calc(100vw-5rem))]">
                    <Hero {settings} />
                </div>
            </PreviewMorph>
        </ComponentPreview>
    </section>

    <section id="installation" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Installation</Typography.H2>
        <InstallCommand command={meta.install.cli} />
    </section>

    <section id="usage" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Usage</Typography.H2>
        <Typography.Text variant="supporting">
            <Typography.InlineCode>from</Typography.InlineCode>
            defaults to
            <Typography.InlineCode>"assistant"</Typography.InlineCode>.
            <Typography.InlineCode>status="streaming"</Typography.InlineCode>
            marks the message busy, and
            <Typography.InlineCode>status="error"</Typography.InlineCode>
            adds a Failed label above the content. On devices with a mouse,
            <Typography.InlineCode>Actions</Typography.InlineCode>
            stays hidden until the message is hovered or focused. Give icon-only actions an
            <Typography.InlineCode>aria-label</Typography.InlineCode>.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </section>

    <!-- ─── Examples ──────────────────────────────────────────────── -->
    <section id="examples" class="scroll-mt-20 flex flex-col gap-10">
        <div>
            <Typography.H2 class="docs-section-heading">Examples</Typography.H2>
        </div>

        <div id="actions" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">With actions</Typography.H3>
            <Typography.Text variant="supporting">
                Add copy and regenerate buttons that appear when the message is hovered or focused.
            </Typography.Text>
            <ComponentPreview code={ActionsSrc}>
                <div class="w-full max-w-2xl">
                    <Actions />
                </div>
            </ComponentPreview>
        </div>

        <div id="failed" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Failed response</Typography.H3>
            <Typography.Text variant="supporting">
                Set <Typography.InlineCode>status="error"</Typography.InlineCode> to label a failed
                reply, and use a system message for notes between turns.
            </Typography.Text>
            <ComponentPreview code={FailedSrc}>
                <div class="w-full max-w-2xl">
                    <Failed />
                </div>
            </ComponentPreview>
        </div>
    </section>
</div>
