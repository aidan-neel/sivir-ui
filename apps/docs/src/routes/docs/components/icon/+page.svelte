<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import DocsPager from '#lib/components/docs/docs-pager.svelte';
    import { ComponentPreview, InstallCommand } from '#lib/components/docs/index.js';
    import Hero from './examples/hero.svelte';
    import HeroSrc from './examples/hero.svelte?raw';
    import Labelled from './examples/labelled.svelte';
    import LabelledSrc from './examples/labelled.svelte?raw';
    import Sizes from './examples/sizes.svelte';
    import SizesSrc from './examples/sizes.svelte?raw';
    import StrokeWidth from './examples/stroke-width.svelte';
    import StrokeWidthSrc from './examples/stroke-width.svelte?raw';

    const installCommand = 'bunx @sivir-ui/svelte add icon';
</script>

<svelte:head>
    <title>Sivir · Icon</title>
    <meta
        name="description"
        content="Renders a Hugeicons icon as inline SVG, on the server and in the browser."
    />
</svelte:head>

<div data-docs-page class="flex flex-col gap-10">
    <!-- ─── Header ────────────────────────────────────────────────── -->
    <header class="flex items-start justify-between gap-4">
        <div>
            <Typography.H1> Icon </Typography.H1>
            <Typography.Text variant="lead" class="mt-2 max-w-2xl">
                Draws one Hugeicons icon as inline SVG. It renders during server rendering, so icons
                are in the first paint, and it inherits the surrounding text color.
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
        <Typography.H2 class="docs-section-heading"> Installation </Typography.H2>
        <InstallCommand command={installCommand} />
    </section>

    <!-- ─── Usage ─────────────────────────────────────────────────── -->
    <section id="usage" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading"> Usage </Typography.H2>
        <Typography.Text variant="supporting">
            Import each icon from its own path in
            <Typography.InlineCode>@hugeicons/core-free-icons</Typography.InlineCode>
            and pass it to
            <Typography.InlineCode>icon</Typography.InlineCode>. Deep imports keep the bundle to the
            icons you use. <Typography.InlineCode>size</Typography.InlineCode> sets width and height
            (24 by default), <Typography.InlineCode>strokeWidth</Typography.InlineCode> replaces the
            1.5 stroke, and other attributes go to the
            <Typography.InlineCode>svg</Typography.InlineCode>.
        </Typography.Text>
        <CodeBlock
            code={`import Search01Icon from '@hugeicons/core-free-icons/Search01Icon';\nimport { Icon } from '@sivir-ui/svelte/components/icon';\n\n<Icon icon={Search01Icon} size={16} />`}
            lang="svelte"
            copy="overlay"
        />
        <Typography.Text variant="supporting">
            The icon is hidden from assistive technology unless you give it
            <Typography.InlineCode>aria-label</Typography.InlineCode>,
            <Typography.InlineCode>aria-labelledby</Typography.InlineCode>, or a
            <Typography.InlineCode>role</Typography.InlineCode>. Components that take an icon, such
            as Badge, accept the same data.
        </Typography.Text>
    </section>

    <!-- ─── Examples ──────────────────────────────────────────────── -->
    <section id="examples" class="scroll-mt-20 flex flex-col gap-10">
        <div>
            <Typography.H2 class="docs-section-heading"> Examples </Typography.H2>
        </div>

        <div id="sizes" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading"> Sizes </Typography.H3>
            <ComponentPreview code={SizesSrc}>
                <Sizes />
            </ComponentPreview>
        </div>

        <div id="stroke-width" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading"> Stroke width </Typography.H3>
            <ComponentPreview code={StrokeWidthSrc}>
                <StrokeWidth />
            </ComponentPreview>
        </div>

        <div id="labelled" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading"> Meaningful icons </Typography.H3>
            <ComponentPreview code={LabelledSrc}>
                <Labelled />
            </ComponentPreview>
        </div>
    </section>
</div>
