<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { getComponentDocMeta } from '#lib/component-docs.js';
    import DocsPager from '#lib/components/docs/docs-pager.svelte';
    import { ComponentPreview, InstallCommand } from '#lib/components/docs/index.js';
    import Disabled from './examples/disabled.svelte';
    import DisabledSrc from './examples/disabled.svelte?raw';
    import Hero from './examples/hero.svelte';
    import HeroSrc from './examples/hero.svelte?raw';
    import SaveOnDrop from './examples/save-on-drop.svelte';
    import SaveOnDropSrc from './examples/save-on-drop.svelte?raw';

    const meta = getComponentDocMeta('reorder-list');

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import { ReorderList } from '@sivir-ui/svelte/components/reorder-list';

    type Step = { id: string; name: string };

    let steps = $state<Step[]>([
        { id: 'build', name: 'Build' },
        { id: 'test', name: 'Test' },
        { id: 'deploy', name: 'Deploy' }
    ]);

    function saveOrder(next: Step[]) {
        localStorage.setItem('pipeline-order', JSON.stringify(next.map((step) => step.id)));
    }
<\/script>

<ReorderList
    bind:items={steps}
    getId={(step) => step.id}
    getLabel={(step) => step.name}
    label="Pipeline steps"
    onCommit={saveOrder}
>
    {#snippet children(step)}
        <span>{step.name}</span>
    {/snippet}
</ReorderList>`;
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
                Rows trade places as you drag, so the list shows the new order before you drop. With
                the keyboard, Space or Enter grabs a row, Up and Down move it, and Escape restores
                the original order.
            </Typography.Text>
        </div>
        <DocsPager />
    </header>

    <section id="hero" class="scroll-mt-20 flex flex-col gap-4">
        <ComponentPreview code={HeroSrc}>
            <div class="w-full max-w-md">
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
            Bind <Typography.InlineCode>items</Typography.InlineCode>. It updates, and
            <Typography.InlineCode>onReorder</Typography.InlineCode>
            fires, each time a row passes a neighbor. Save from
            <Typography.InlineCode>onCommit</Typography.InlineCode>, which fires once on drop. Row
            content is hidden from screen readers, so
            <Typography.InlineCode>getLabel</Typography.InlineCode>
            supplies the text announced for each row. Rows can be dragged from anywhere with a
            mouse, pen, or touch.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </section>

    <!-- ─── Examples ──────────────────────────────────────────────── -->
    <section id="examples" class="scroll-mt-20 flex flex-col gap-10">
        <div>
            <Typography.H2 class="docs-section-heading">Examples</Typography.H2>
        </div>

        <div id="save-on-drop" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Save on drop</Typography.H3>
            <Typography.Text variant="supporting">
                Persist the new order from <Typography.InlineCode>onCommit</Typography.InlineCode>,
                which fires once when a row is dropped.
            </Typography.Text>
            <ComponentPreview code={SaveOnDropSrc}>
                <div class="w-full max-w-md">
                    <SaveOnDrop />
                </div>
            </ComponentPreview>
        </div>

        <div id="disabled" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Disabled</Typography.H3>
            <Typography.Text variant="supporting">
                Set <Typography.InlineCode>disabled</Typography.InlineCode> to lock the order while
                it can't change.
            </Typography.Text>
            <ComponentPreview code={DisabledSrc}>
                <div class="w-full max-w-md">
                    <Disabled />
                </div>
            </ComponentPreview>
        </div>
    </section>
</div>
