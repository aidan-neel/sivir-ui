<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { getComponentDocMeta } from '#lib/component-docs.js';
    import DocsPager from '#lib/components/docs/docs-pager.svelte';
    import {
        ComponentPreview,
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

<div data-docs-page class="flex flex-col gap-10">
    <!-- ─── Header ────────────────────────────────────────────────── -->
    <header class="flex items-start justify-between gap-4">
        <div>
            <Typography.H1>{meta.title}</Typography.H1>
            <Typography.Text variant="lead" class="mt-2 max-w-2xl">
                Wraps content in a scroll viewport with a theme-colored scrollbar. Set
                <Typography.InlineCode>orientation</Typography.InlineCode>
                to vertical (the default), horizontal, or both.
            </Typography.Text>
        </div>
        <DocsPager />
    </header>

    <!-- ─── Hero Example ──────────────────────────────────────────── -->
    <section id="hero" class="scroll-mt-20 flex flex-col gap-4">
        <ComponentPreview code={heroCode} props={heroProps} {changed}>
            <Hero showCues={settings.showCues} blur={settings.blur} />
        </ComponentPreview>
    </section>

    <!-- ─── Installation ──────────────────────────────────────────── -->
    <section id="installation" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Installation</Typography.H2>
        <InstallCommand command={meta.install.cli} />
    </section>

    <!-- ─── Usage ─────────────────────────────────────────────────── -->
    <section id="usage" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Usage</Typography.H2>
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
    </section>

    <!-- ─── Examples ──────────────────────────────────────────────── -->
    <section id="examples" class="scroll-mt-20 flex flex-col gap-10">
        <div>
            <Typography.H2 class="docs-section-heading">Examples</Typography.H2>
        </div>

        <div id="horizontal" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Horizontal</Typography.H3>
            <Typography.Text variant="supporting">
                Set <Typography.InlineCode>orientation="horizontal"</Typography.InlineCode> to
                scroll a row of items that overflows its width.
            </Typography.Text>
            <ComponentPreview code={HorizontalSrc}>
                <Horizontal />
            </ComponentPreview>
        </div>
    </section>
</div>
