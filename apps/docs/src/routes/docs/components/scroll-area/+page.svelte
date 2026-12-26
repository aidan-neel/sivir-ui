<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { getComponentDocMeta } from '#lib/component-docs.js';
    import {
        ComponentPreview,
        DocsSection,
        DocsSubsection,
        InstallCommand,
        PropGroup,
        PropSwitch
    } from '#lib/components/docs/index.js';
    import Hero from './examples/hero.svelte';
    import Horizontal from './examples/horizontal.svelte';
    import HorizontalSrc from './examples/horizontal.svelte?raw';
    import {
        changedScrollAreaProps,
        type ScrollAreaSettings,
        scrollAreaCode,
        scrollAreaDefaults
    } from './playground/playground';

    const meta = getComponentDocMeta('scroll-area');

    let settings = $state<ScrollAreaSettings>({
        ...scrollAreaDefaults
    });

    const heroCode = $derived(scrollAreaCode(settings));
    const changed = $derived(changedScrollAreaProps(settings));

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import { ScrollArea } from '@sivir-ui/svelte/components/scroll-area';

    const files = ['README.md', 'package.json', 'src/app.css', 'src/routes/+page.svelte'];
<\/script>

<ScrollArea class="h-48 w-64 rounded-lg border" aria-label="Changed files">
    {#each files as file (file)}
        <p class="px-3 py-2 text-sm">{file}</p>
    {/each}
</ScrollArea>`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
</script>

{#snippet heroProps()}
    <PropGroup title="Edge cues">
        <PropSwitch label="Show cues" bind:checked={settings.showCues} />
        <PropSwitch label="Blur" bind:checked={settings.blur} />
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
                Wraps content in a scroll viewport with a theme-colored scrollbar. Set
                <Typography.InlineCode>orientation</Typography.InlineCode>
                to vertical (the default), horizontal, or both.
            </Typography.Text>
        </header>

        <section id="hero" class="scroll-mt-20">
            <ComponentPreview code={heroCode} props={heroProps} {changed}>
                <Hero showCues={settings.showCues} blur={settings.blur} />
            </ComponentPreview>
        </section>
    </div>

    <DocsSection id="installation" title="Installation">
        <InstallCommand slug={meta.slug} />
    </DocsSection>

    <DocsSection id="usage" title="Usage">
        <Typography.Text variant="supporting">
            Give ScrollArea a height or max height.
            <Typography.InlineCode>class</Typography.InlineCode>
            styles the outer frame. Other attributes, such as
            <Typography.InlineCode>aria-label</Typography.InlineCode>, go on the scrolling viewport,
            which you can bind with <Typography.InlineCode>bind:element</Typography.InlineCode>. In
            vertical orientation, a fading chevron marks each edge with more to scroll; pass
            <Typography.InlineCode>{'showCues={false}'}</Typography.InlineCode>
            to hide it or
            <Typography.InlineCode>blur</Typography.InlineCode>
            to blur content beneath it.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </DocsSection>

    <DocsSection id="examples" title="Examples">
        <DocsSubsection id="horizontal" title="Horizontal">
            <Typography.Text variant="supporting">
                Set <Typography.InlineCode>orientation="horizontal"</Typography.InlineCode> to
                scroll a row of items that overflows its width.
            </Typography.Text>
            <ComponentPreview code={HorizontalSrc}>
                <Horizontal />
            </ComponentPreview>
        </DocsSubsection>
    </DocsSection>
</div>
