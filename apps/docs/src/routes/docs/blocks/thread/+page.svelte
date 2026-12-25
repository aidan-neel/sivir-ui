<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { blockUsage } from '#lib/block-usage.js';
    import BlockPage from '#lib/components/docs/block-page.svelte';
    import type { PageProps } from './$types';

    const { data }: PageProps = $props();
</script>

<BlockPage
    block={data.block}
    files={data.files}
    builtWith={[
        {
            slug: 'message',
            role: 'The question and the assistant’s turn.'
        },
        {
            slug: 'reasoning',
            role: 'The live label, the timer, and the trace of searches and thoughts.'
        },
        {
            slug: 'source',
            role: 'The pages under each search, and the citations with their previews.'
        },
        {
            slug: 'response-stream',
            role: 'The paced reveal of thoughts and answer text.'
        },
        {
            slug: 'spinner',
            role: 'The search in progress.'
        },
        {
            slug: 'button',
            role: 'Try again, after an error.'
        }
    ]}
>
    {#snippet hint()}
        The preview plays a scripted answer. Each citation links to its source.
    {/snippet}

    {#snippet usage()}
        <Typography.Text variant="supporting">
            Render one <Typography.InlineCode>Thread</Typography.InlineCode> for each question,
            inside your own scroll area or
            <Typography.InlineCode>Conversation</Typography.InlineCode>. Keep the turn in state and
            update it as your server streams: append to
            <Typography.InlineCode>steps</Typography.InlineCode>
            and
            <Typography.InlineCode>answer</Typography.InlineCode>, and move
            <Typography.InlineCode>status</Typography.InlineCode>
            from
            <Typography.InlineCode>thinking</Typography.InlineCode>
            to
            <Typography.InlineCode>answering</Typography.InlineCode>
            to
            <Typography.InlineCode>complete</Typography.InlineCode>. The labels, timer, and text
            pacing follow from that.
        </Typography.Text>
        <CodeBlock code={blockUsage.thread} lang="svelte" copy="overlay" />
        <Typography.Text variant="supporting">
            Set <Typography.InlineCode>status</Typography.InlineCode> to
            <Typography.InlineCode>error</Typography.InlineCode>
            when the stream fails. What has arrived stays on screen, with
            <Typography.InlineCode>errorMessage</Typography.InlineCode>
            and a Try again button below it. A thread that starts out
            <Typography.InlineCode>complete</Typography.InlineCode>
            shows its text straight away; pass
            <Typography.InlineCode>duration</Typography.InlineCode>
            to keep its thinking time.
        </Typography.Text>
    {/snippet}
</BlockPage>
