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
    import FileRow from './examples/file-row.svelte';
    import FileRowSrc from './examples/file-row.svelte?raw';
    import Hero from './examples/hero.svelte';
    import HeroSrc from './examples/hero.svelte?raw';
    import Image from './examples/image.svelte';
    import ImageSrc from './examples/image.svelte?raw';
    import TaskCard from './examples/task-card.svelte';
    import TaskCardSrc from './examples/task-card.svelte?raw';

    const meta = getComponentDocMeta('context-menu');

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import * as ContextMenu from '@sivir-ui/svelte/components/context-menu';

    let zoom = $state(1);
    let showGrid = $state(true);
<\/script>

<ContextMenu.Root>
    <ContextMenu.Trigger>
        <div>Canvas</div>
    </ContextMenu.Trigger>
    <ContextMenu.Content>
        <ContextMenu.Item callback={() => (zoom = 1)}>Reset zoom</ContextMenu.Item>
        <ContextMenu.CheckboxItem value="grid" bind:checked={showGrid}>
            Show grid
        </ContextMenu.CheckboxItem>
    </ContextMenu.Content>
</ContextMenu.Root>`;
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
                Opens at the pointer on right-click or a tap on touch screens. From the keyboard,
                focus the trigger and press the Menu key or Shift+F10.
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
            Pass the action as <Typography.InlineCode>callback</Typography.InlineCode>;
            <Typography.InlineCode>ContextMenu.Item</Typography.InlineCode>
            ignores
            <Typography.InlineCode>onclick</Typography.InlineCode>.
            <Typography.InlineCode>CheckboxItem</Typography.InlineCode>
            requires a unique
            <Typography.InlineCode>value</Typography.InlineCode>
            and draws its checkmark at the trailing edge. Content caps its height and scrolls longer
            menus; add a
            <Typography.InlineCode>max-h-*</Typography.InlineCode>
            class to change the cap.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </DocsSection>

    <DocsSection id="examples" title="Examples">
        <DocsSubsection id="file-row" title="File actions">
            <Typography.Text variant="supporting">
                Wrap any element in Trigger to open the menu on right-click.
            </Typography.Text>
            <ComponentPreview code={FileRowSrc}>
                <FileRow />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="image" title="Image actions">
            <Typography.Text variant="supporting">
                Pass each action as <Typography.InlineCode>callback</Typography.InlineCode> on Item.
            </Typography.Text>
            <ComponentPreview code={ImageSrc}>
                <Image />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="task-card" title="Task actions">
            <Typography.Text variant="supporting">
                Lead items with an icon to make actions easier to scan.
            </Typography.Text>
            <ComponentPreview code={TaskCardSrc}>
                <TaskCard />
            </ComponentPreview>
        </DocsSubsection>
    </DocsSection>
</div>
