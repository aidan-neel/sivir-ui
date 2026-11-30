<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { getComponentDocMeta } from '#lib/component-docs.js';
    import DocsPager from '#lib/components/docs/docs-pager.svelte';
    import { ComponentPreview, InstallCommand } from '#lib/components/docs/index.js';

    import Hero from './examples/hero.svelte';
    import HeroSrc from './examples/hero.svelte?raw';
    import Separators from './examples/separators.svelte';
    import SeparatorsSrc from './examples/separators.svelte?raw';
    import WithIcon from './examples/with-icon.svelte';
    import WithIconSrc from './examples/with-icon.svelte?raw';

    const meta = getComponentDocMeta('breadcrumb');

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import * as Breadcrumb from '@sivir-ui/svelte/components/breadcrumb';
<\/script>

<Breadcrumb.Root>
    <Breadcrumb.Item href="/projects">Projects</Breadcrumb.Item>
    <Breadcrumb.Separator />
    <Breadcrumb.Item href="/projects/atlas">Atlas</Breadcrumb.Item>
</Breadcrumb.Root>`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
</script>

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
                Links back to the parent pages of the current page, separated by chevrons or your
                own separator.
            </Typography.Text>
        </div>
        <DocsPager />
    </header>

    <!-- ─── Hero Example ──────────────────────────────────────────── -->
    <section id="hero" class="scroll-mt-20 flex flex-col gap-4">
        <ComponentPreview code={HeroSrc}>
            <Hero />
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
            Each Item renders a link. The Item whose
            <Typography.InlineCode>href</Typography.InlineCode>
            matches the current path, read from SvelteKit's
            <Typography.InlineCode>$app/state</Typography.InlineCode>, gets the current-page style.
            An empty Separator renders a chevron.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </section>

    <!-- ─── Examples ──────────────────────────────────────────────── -->
    <section id="examples" class="scroll-mt-20 flex flex-col gap-10">
        <Typography.H2 class="docs-section-heading">Examples</Typography.H2>

        <div id="separators" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Separator styles</Typography.H3>
            <Typography.Text variant="supporting">
                Pass any content to Separator, such as an icon or a slash.
            </Typography.Text>
            <ComponentPreview code={SeparatorsSrc}>
                <Separators />
            </ComponentPreview>
        </div>

        <div id="with-icon" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">With home icon</Typography.H3>
            <Typography.Text variant="supporting">
                Use an icon for the root item and keep its name in an
                <Typography.InlineCode>sr-only</Typography.InlineCode>
                label.
            </Typography.Text>
            <ComponentPreview code={WithIconSrc}>
                <WithIcon />
            </ComponentPreview>
        </div>
    </section>
</div>
