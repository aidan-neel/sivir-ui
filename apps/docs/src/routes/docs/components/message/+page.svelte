<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import type { MessageStatus } from '@sivir-ui/svelte/components/message';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { getComponentDocMeta } from '#lib/component-docs.js';
    import {
        ComponentPreview,
        DocsSection,
        DocsSubsection,
        InstallCommand,
        PreviewMorph,
        PropGroup,
        PropRow,
        PropSegmented,
        PropSwitch
    } from '#lib/components/docs/index.js';
    import Edit from './examples/edit.svelte';
    import EditSrc from './examples/edit.svelte?raw';
    import Failed from './examples/failed.svelte';
    import FailedSrc from './examples/failed.svelte?raw';
    import Hero from './examples/hero.svelte';
    import Thread from './examples/thread.svelte';
    import ThreadSrc from './examples/thread.svelte?raw';
    import {
        changedMessageProps,
        type MessageSettings,
        messageCode,
        messageDefaults
    } from './playground/playground';

    const meta = getComponentDocMeta('message');

    const statusOptions: {
        value: MessageStatus;
        label: string;
    }[] = [
        {
            value: 'idle',
            label: 'Idle'
        },
        {
            value: 'streaming',
            label: 'Streaming'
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
    const morphKey = $derived([settings.status, settings.timestamp, settings.avatar].join('-'));

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import { CopyButton } from '@sivir-ui/svelte/components/copy-button';
    import * as Message from '@sivir-ui/svelte/components/message';

    const reply = 'I found three sources that agree on the release date.';
<\/script>

<Message.Root from="user">
    <Message.Content>When did version 2 ship?</Message.Content>
</Message.Root>

<Message.Root from="assistant">
    <Message.Content>{reply}</Message.Content>
    <Message.Signature name="Ada" timestamp="2:31 PM">
        <Message.Actions>
            <CopyButton text={reply} label="Copy reply" />
        </Message.Actions>
    </Message.Signature>
</Message.Root>`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
</script>

{#snippet messageProps()}
    <PropGroup title="Root">
        <PropRow label="Status">
            <PropSegmented
                label="Status"
                size="sm"
                options={statusOptions}
                bind:value={settings.status}
            />
        </PropRow>
    </PropGroup>
    <PropGroup title="Signature">
        <PropSwitch label="Timestamp" bind:checked={settings.timestamp} />
        <PropSwitch label="Avatar" bind:checked={settings.avatar} />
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
                Your messages sit in a bubble on the right. Replies run the full width and end with
                a signature: who wrote it, when, and what you can do with it.
            </Typography.Text>
        </header>

        <section id="hero" class="scroll-mt-20">
            <ComponentPreview code={heroCode} props={messageProps} {changed}>
                <PreviewMorph key={morphKey}>
                    <div class="w-[min(42rem,calc(100vw-5rem))]">
                        <Hero {settings} />
                    </div>
                </PreviewMorph>
            </ComponentPreview>
        </section>
    </div>

    <DocsSection id="installation" title="Installation">
        <InstallCommand slug={meta.slug} />
    </DocsSection>

    <DocsSection id="usage" title="Usage">
        <Typography.Text variant="supporting">
            <Typography.InlineCode>from</Typography.InlineCode>
            defaults to
            <Typography.InlineCode>"assistant"</Typography.InlineCode>. Put
            <Typography.InlineCode>Actions</Typography.InlineCode>
            inside
            <Typography.InlineCode>Signature</Typography.InlineCode>
            for a reply, or directly in
            <Typography.InlineCode>Root</Typography.InlineCode>
            for a user message. They appear on hover and focus, and always on touch screens. While
            <Typography.InlineCode>status</Typography.InlineCode>
            is
            <Typography.InlineCode>"streaming"</Typography.InlineCode>
            the signature says “Writing”. Pass your own
            <Typography.InlineCode>status</Typography.InlineCode>
            text to
            <Typography.InlineCode>Signature</Typography.InlineCode>
            to name the current step, and it rolls to each new one.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </DocsSection>

    <DocsSection id="examples" title="Examples">
        <DocsSubsection id="thread" title="In a thread">
            <Typography.Text variant="supporting">
                Give every reply a signature. Only the latest one shows its name. Earlier replies
                keep their actions, which appear below the text on hover. If your messages are not
                siblings, set
                <Typography.InlineCode>latest</Typography.InlineCode>
                yourself.
            </Typography.Text>
            <ComponentPreview code={ThreadSrc}>
                <div class="w-full max-w-2xl">
                    <Thread />
                </div>
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="edit" title="Edit a message">
            <Typography.Text variant="supporting">
                Swap <Typography.InlineCode>Content</Typography.InlineCode> for
                <Typography.InlineCode>Editor</Typography.InlineCode>
                to change a message in place. Enter sends and Escape cancels.
            </Typography.Text>
            <ComponentPreview code={EditSrc}>
                <div class="w-full max-w-2xl">
                    <Edit />
                </div>
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="failed" title="Stopped reply">
            <Typography.Text variant="supporting">
                <Typography.InlineCode>status="error"</Typography.InlineCode>
                marks a reply that stopped early. Put the way forward in the signature’s
                <Typography.InlineCode>action</Typography.InlineCode>. Press Continue to see a
                system note.
            </Typography.Text>
            <ComponentPreview code={FailedSrc}>
                <div class="w-full max-w-2xl">
                    <Failed />
                </div>
            </ComponentPreview>
        </DocsSubsection>
    </DocsSection>
</div>
