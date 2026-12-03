<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { getComponentDocMeta } from '#lib/component-docs.js';
    import DocsPager from '#lib/components/docs/docs-pager.svelte';
    import { ComponentPreview, InstallCommand } from '#lib/components/docs/index.js';

    import Hero from './examples/hero.svelte';
    import HeroSrc from './examples/hero.svelte?raw';
    import Streaming from './examples/streaming.svelte';
    import StreamingSrc from './examples/streaming.svelte?raw';

    const meta = getComponentDocMeta('markdown');

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import { Markdown } from '@sivir-ui/svelte/components/markdown';

    const content = [
        '## Result',
        '',
        '| File | Status |',
        '| --- | --- |',
        '| app.ts | Updated |',
        '',
        '- [x] Run checks'
    ].join('\\n');
<\/script>

<Markdown {content} />`;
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
                Fenced code renders in a Sivir code block with syntax highlighting. External links
                open in a new tab. Links with schemes other than http, https, and mailto render as
                plain text.
            </Typography.Text>
        </div>
        <DocsPager />
    </header>

    <section id="hero" class="scroll-mt-20 flex flex-col gap-4">
        <ComponentPreview code={HeroSrc}>
            <div class="w-full max-w-2xl">
                <Hero />
            </div>
        </ComponentPreview>
    </section>

    <section id="installation" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Installation</Typography.H2>
        <InstallCommand command={meta.install.cli} />
    </section>

    <section id="usage" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Usage</Typography.H2>
        <Typography.Text variant="supporting">
            Pass the Markdown string as <Typography.InlineCode>content</Typography.InlineCode>.
            Tables, task lists, and strikethrough are supported. Raw HTML is displayed as text, and
            images load only from relative URLs; other images show their alt text. Set
            <Typography.InlineCode>streaming</Typography.InlineCode>
            while chunks are arriving to show a caret and mark the output busy.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </section>

    <!-- ─── Examples ──────────────────────────────────────────────── -->
    <section id="examples" class="scroll-mt-20 flex flex-col gap-10">
        <div>
            <Typography.H2 class="docs-section-heading">Examples</Typography.H2>
        </div>

        <div id="streaming" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Streaming response</Typography.H3>
            <Typography.Text variant="supporting">
                Append chunks to <Typography.InlineCode>content</Typography.InlineCode> and set
                <Typography.InlineCode>streaming</Typography.InlineCode>
                until the last one lands.
            </Typography.Text>
            <ComponentPreview code={StreamingSrc}>
                <div class="w-full max-w-2xl">
                    <Streaming />
                </div>
            </ComponentPreview>
        </div>
    </section>
</div>
