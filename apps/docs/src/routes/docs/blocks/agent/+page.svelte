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
            role: 'The request and the agent’s turn.'
        },
        {
            slug: 'reasoning',
            role: 'The opening plan, which folds away when the work starts.'
        },
        {
            slug: 'tool',
            role: 'The live label, the timer, and a row for each call.'
        },
        {
            slug: 'file-diff',
            role: 'The diff under each edit, and the changed files at the end.'
        },
        {
            slug: 'response-stream',
            role: 'The paced reveal of the plan and the report.'
        },
        {
            slug: 'spinner',
            role: 'The call in progress.'
        },
        {
            slug: 'button',
            role: 'Try again, after an error.'
        }
    ]}
>
    {#snippet hint()}
        The preview plays a scripted run. Select a row with an arrow to open its diff or output.
    {/snippet}

    {#snippet usage()}
        <Typography.Text variant="supporting">
            Render one <Typography.InlineCode>Agent</Typography.InlineCode> for each request, inside
            your own scroll area or
            <Typography.InlineCode>Conversation</Typography.InlineCode>. Keep the run in state, add
            to
            <Typography.InlineCode>calls</Typography.InlineCode>
            as tools start, and update each call when it returns. Move
            <Typography.InlineCode>status</Typography.InlineCode>
            from
            <Typography.InlineCode>thinking</Typography.InlineCode>
            to
            <Typography.InlineCode>working</Typography.InlineCode>
            to
            <Typography.InlineCode>answering</Typography.InlineCode>
            to
            <Typography.InlineCode>complete</Typography.InlineCode>.
        </Typography.Text>
        <CodeBlock code={blockUsage.agent} lang="svelte" copy="overlay" />
        <Typography.Text variant="supporting">
            Each call is a
            <Typography.InlineCode>search</Typography.InlineCode>,
            <Typography.InlineCode>read</Typography.InlineCode>,
            <Typography.InlineCode>edit</Typography.InlineCode>, or
            <Typography.InlineCode>run</Typography.InlineCode>. The live label and the summary, such
            as “Read 2 files, edited 1 file”, are worked out from them. An edit opens its diff when
            it finishes, and a failed call opens its output. To name other tools, edit the copied
            <Typography.InlineCode>labels.ts</Typography.InlineCode>.
        </Typography.Text>
    {/snippet}
</BlockPage>
