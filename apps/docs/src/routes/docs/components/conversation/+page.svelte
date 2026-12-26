<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { getComponentDocMeta } from '#lib/component-docs.js';
    import {
        ComponentPreview,
        DocsSection,
        DocsSubsection,
        InstallCommand
    } from '#lib/components/docs/index.js';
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
    <Conversation.Rail />
    <Conversation.ScrollButton />
</Conversation.Root>`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
</script>

<svelte:head>
    <title>{meta.pageTitle}</title>
    <meta name="description" content={meta.summary} />
</svelte:head>

<div data-docs-page class="flex flex-col gap-16">
    <div class="flex flex-col gap-8">
        <header>
            <Typography.H1>{meta.title}</Typography.H1>
            <Typography.Text variant="lead" class="mt-2 max-w-[60ch]">
                The transcript stays at the latest message until you scroll up. Marks on the left
                take you back to any earlier prompt.
            </Typography.Text>
        </header>

        <section id="hero" class="scroll-mt-20">
            <ComponentPreview code={HeroSrc}>
                <Hero />
            </ComponentPreview>
        </section>
    </div>

    <DocsSection id="installation" title="Installation">
        <InstallCommand slug={meta.slug} />
    </DocsSection>

    <DocsSection id="usage" title="Usage">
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
    </DocsSection>

    <DocsSection id="examples" title="Examples">
        <DocsSubsection id="prompts" title="Move between prompts">
            <Typography.Text variant="supporting">
                <Typography.InlineCode>Rail</Typography.InlineCode>
                draws one mark for each user message. Point at a mark to read the prompt and the
                start of its reply, and click to go there. It finds
                <Typography.InlineCode>Message</Typography.InlineCode>
                elements itself, shows from the second prompt, and hides on small screens. Pass a
                <Typography.InlineCode>children</Typography.InlineCode>
                snippet to change the card. The preview at the top of this page uses it.
            </Typography.Text>
        </DocsSubsection>

        <DocsSubsection id="empty-state" title="Empty state">
            <Typography.Text variant="supporting">
                The <Typography.InlineCode>action</Typography.InlineCode> of
                <Typography.InlineCode>Empty</Typography.InlineCode>
                fills the width, so the composer can start in the middle of the page.
            </Typography.Text>
            <ComponentPreview code={EmptyStateSrc}>
                <EmptyState />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="follow-output" title="Reply while reading">
            <Typography.Text variant="supporting">
                Send the message, then scroll up before the reply arrives. The
                <Typography.InlineCode>reply</Typography.InlineCode>
                snippet of
                <Typography.InlineCode>ScrollButton</Typography.InlineCode>
                replaces its label when a reply finishes out of view.
            </Typography.Text>
            <ComponentPreview code={FollowOutputSrc}>
                <div class="w-full max-w-2xl">
                    <FollowOutput />
                </div>
            </ComponentPreview>
        </DocsSubsection>
    </DocsSection>
</div>
