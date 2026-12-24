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
    import CustomTrigger from './examples/custom-trigger.svelte';
    import CustomTriggerSrc from './examples/custom-trigger.svelte?raw';
    import Grouped from './examples/grouped.svelte';
    import GroupedSrc from './examples/grouped.svelte?raw';
    import Hero from './examples/hero.svelte';
    import HeroSrc from './examples/hero.svelte?raw';

    const meta = getComponentDocMeta('fullscreen-nav');

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import * as FullscreenNav from '@sivir-ui/svelte/components/fullscreen-nav';
<\/script>

<FullscreenNav.Root>
    <FullscreenNav.Trigger />
    <FullscreenNav.Content label="Site navigation">
        <FullscreenNav.Close />
        <FullscreenNav.Group heading="Menu">
            <FullscreenNav.Link href="/">Home</FullscreenNav.Link>
            <FullscreenNav.Link href="/docs">Docs</FullscreenNav.Link>
        </FullscreenNav.Group>
    </FullscreenNav.Content>
</FullscreenNav.Root>`;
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
                Opens a full-screen layer of grouped links from a menu button. Choosing a link
                closes the menu.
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
            Each <Typography.InlineCode>Group</Typography.InlineCode> requires a
            <Typography.InlineCode>heading</Typography.InlineCode>.
            <Typography.InlineCode>Trigger</Typography.InlineCode>
            and
            <Typography.InlineCode>Close</Typography.InlineCode>
            render a menu and an X icon unless you pass children.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
        <DocsSubsection id="behavior" title="Behavior">
            <ul
                class="m-0 flex max-w-[62ch] list-disc flex-col gap-2 ps-5 text-sm leading-relaxed text-foreground-muted"
            >
                <li>
                    Focus is trapped inside the menu and restored to the trigger after it closes.
                </li>
                <li>Page scrolling is locked while the navigation is open.</li>
                <li>Press Escape, use Close, or activate a Link to dismiss the menu.</li>
                <li>
                    Links are sized for touch, scale on press, and vibrate briefly on tap on devices
                    that support it.
                </li>
                <li>
                    Content is labeled "Navigation menu" by default. Pass
                    <Typography.InlineCode>label</Typography.InlineCode>
                    to name it more specifically.
                </li>
            </ul>
        </DocsSubsection>
    </DocsSection>

    <DocsSection id="examples" title="Examples">
        <DocsSubsection id="grouped-navigation" title="Grouped navigation">
            <Typography.Text variant="supporting">
                Use one <Typography.InlineCode>Group</Typography.InlineCode> per section; its
                heading labels the links below it.
            </Typography.Text>
            <ComponentPreview code={GroupedSrc}>
                <Grouped />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="custom-trigger" title="Custom trigger">
            <Typography.Text variant="supporting">
                Pass children to <Typography.InlineCode>Trigger</Typography.InlineCode> to replace
                the default icon with a visible label.
            </Typography.Text>
            <ComponentPreview code={CustomTriggerSrc}>
                <CustomTrigger />
            </ComponentPreview>
        </DocsSubsection>
    </DocsSection>
</div>
