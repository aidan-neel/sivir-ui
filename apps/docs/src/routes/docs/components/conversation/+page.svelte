<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { getComponentDocMeta } from '#lib/component-docs.js';
    import DocsPager from '#lib/components/docs/docs-pager.svelte';
    import { ComponentPreview, InstallCommand } from '#lib/components/docs/index.js';
    import EmptyState from './examples/empty-state.svelte';
    import EmptyStateSrc from './examples/empty-state.svelte?raw';
    import FollowOutput from './examples/follow-output.svelte';
    import FollowOutputSrc from './examples/follow-output.svelte?raw';
    import Hero from './examples/hero.svelte';
    import HeroSrc from './examples/hero.svelte?raw';

    const meta = getComponentDocMeta('conversation');
    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import * as Conversation from '@sivir-ui/svelte/components/conversation';
    import * as Message from '@sivir-ui/svelte/components/message';

    let follow = $state(true);
<\/script>

<Conversation.Root bind:follow class="h-[32rem]">
    <Conversation.Content aria-label="Support conversation">
        <Message.Root from="assistant">
            <Message.Content>I found the failed request.</Message.Content>
        </Message.Root>
    </Conversation.Content>
    <Conversation.ScrollButton />
</Conversation.Root>`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
</script>

<svelte:head>
    <title>{meta.pageTitle}</title>
    <meta name="description" content={meta.summary} />
</svelte:head>

<div data-docs-page class="flex flex-col gap-10">
    <header class="flex items-start justify-between gap-4">
        <div>
            <Typography.H1>{meta.title}</Typography.H1>
            <Typography.Text variant="lead" class="mt-2 max-w-2xl">
                The transcript stays pinned to the latest message as output arrives. Scrolling up
                pauses following, and the scroll button jumps back to the bottom.
            </Typography.Text>
        </div>
        <DocsPager />
    </header>

    <section id="hero" class="scroll-mt-20 flex flex-col gap-4">
        <ComponentPreview code={HeroSrc}>
            <Hero />
        </ComponentPreview>
    </section>

    <section id="installation" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Installation</Typography.H2>
        <InstallCommand command={meta.install.cli} />
    </section>

    <section id="usage" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Usage</Typography.H2>
        <Typography.Text variant="supporting">
            Give <Typography.InlineCode>Root</Typography.InlineCode> a fixed height so
            <Typography.InlineCode>Content</Typography.InlineCode>
            can scroll.
            <Typography.InlineCode>follow</Typography.InlineCode>
            is bindable and starts as <Typography.InlineCode>true</Typography.InlineCode>. It turns
            off when the user scrolls up and back on within
            <Typography.InlineCode>threshold</Typography.InlineCode>
            pixels of the bottom (80 by default).
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </section>

    <!-- ─── Examples ──────────────────────────────────────────────── -->
    <section id="examples" class="scroll-mt-20 flex flex-col gap-10">
        <Typography.H2 class="docs-section-heading">Examples</Typography.H2>

        <div id="empty-state" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Empty state</Typography.H3>
            <Typography.Text variant="supporting">
                Conversation.Empty takes an <Typography.InlineCode>icon</Typography.InlineCode>, a
                <Typography.InlineCode>title</Typography.InlineCode>, and an
                <Typography.InlineCode>action</Typography.InlineCode>
                for a conversation with no messages.
            </Typography.Text>
            <ComponentPreview code={EmptyStateSrc}>
                <EmptyState />
            </ComponentPreview>
        </div>

        <div id="follow-output" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Follow live output</Typography.H3>
            <Typography.Text variant="supporting">
                Bind <Typography.InlineCode>follow</Typography.InlineCode> to show whether new
                output keeps the view pinned to the bottom.
            </Typography.Text>
            <ComponentPreview code={FollowOutputSrc}>
                <div class="w-full max-w-2xl">
                    <FollowOutput />
                </div>
            </ComponentPreview>
        </div>
    </section>
</div>
