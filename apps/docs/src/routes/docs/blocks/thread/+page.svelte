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
            role: 'The question, the answer, and the signature under it.'
        },
        {
            slug: 'reasoning',
            role: 'The live label, the timer, and the trace of searches and thoughts.'
        },
        {
            slug: 'source',
            role: 'The pages under each search, and the claims with the passages behind them.'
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
        The preview plays a scripted answer. Point at an underlined claim to see its source.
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
            Split the answer so each part with
            <Typography.InlineCode>sources</Typography.InlineCode>
            holds only what those pages support, and pass the sources when you add the part. Put a
            page’s exact words in
            <Typography.InlineCode>quotes</Typography.InlineCode>, or your own summary in
            <Typography.InlineCode>description</Typography.InlineCode>.
        </Typography.Text>
        <Typography.Text variant="supporting">
            Set <Typography.InlineCode>status</Typography.InlineCode> to
            <Typography.InlineCode>error</Typography.InlineCode>
            when the stream fails. What has arrived stays on screen, with
            <Typography.InlineCode>errorMessage</Typography.InlineCode>
            above the signature and a Try again button beside it. Earlier turns take
            <Typography.InlineCode>{'latest={false}'}</Typography.InlineCode>, so only the last
            reply is signed. A thread that starts out
            <Typography.InlineCode>complete</Typography.InlineCode>
            shows its text straight away; pass
            <Typography.InlineCode>duration</Typography.InlineCode>
            to keep its thinking time.
        </Typography.Text>
    {/snippet}
</BlockPage>
