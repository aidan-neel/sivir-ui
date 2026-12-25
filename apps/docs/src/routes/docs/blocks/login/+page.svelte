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
    sourceNote="The files the CLI writes, apart from the Google and GitHub logos."
    builtWith={[
        {
            slug: 'button',
            role: 'The provider buttons, the submit button, and its loading and success states.'
        },
        {
            slug: 'input',
            role: 'The email and password fields.'
        },
        {
            slug: 'label',
            role: 'The name above each field.'
        },
        {
            slug: 'typography',
            role: 'The page heading.'
        }
    ]}
>
    {#snippet hint()}
        Any email and password signs you in here. Use the password
        <Typography.InlineCode>wrong</Typography.InlineCode>
        to see a rejected attempt.
    {/snippet}

    {#snippet usage()}
        <Typography.Text variant="supporting">
            Render <Typography.InlineCode>Login</Typography.InlineCode> as a whole route. The block
            handles validation, pending states, and focus. You connect the two handlers to your
            auth: resolve with
            <Typography.InlineCode>ok: true</Typography.InlineCode>
            once the user is signed in or redirecting, or with a
            <Typography.InlineCode>message</Typography.InlineCode>
            to show on the page.
        </Typography.Text>
        <CodeBlock code={blockUsage.login} lang="svelte" copy="overlay" />
        <Typography.Text variant="supporting">
            To drop a sign-in method, render
            <Typography.InlineCode>LoginForm</Typography.InlineCode>
            or
            <Typography.InlineCode>LoginProviders</Typography.InlineCode>
            on its own, or edit the copied
            <Typography.InlineCode>login.svelte</Typography.InlineCode>.
        </Typography.Text>
    {/snippet}
</BlockPage>
