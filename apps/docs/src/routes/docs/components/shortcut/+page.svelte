<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { getComponentDocMeta } from '#lib/component-docs.js';
    import DocsPager from '#lib/components/docs/docs-pager.svelte';
    import { ComponentPreview, InstallCommand } from '#lib/components/docs/index.js';
    import Basic from './examples/basic.svelte';
    import BasicSrc from './examples/basic.svelte?raw';
    import Context from './examples/context.svelte';
    import ContextSrc from './examples/context.svelte?raw';
    import Hero from './examples/hero.svelte';
    import HeroSrc from './examples/hero.svelte?raw';
    import Modifiers from './examples/modifiers.svelte';
    import ModifiersSrc from './examples/modifiers.svelte?raw';

    const meta = getComponentDocMeta('shortcut');

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import { Shortcut } from '@sivir-ui/svelte/components/shortcut';

    let saved = $state(false);
    let searchOpen = $state(false);

    function save() {
        saved = true;
    }

    function openSearch() {
        searchOpen = true;
    }
<\/script>

<Button onclick={save}>
    Save
    <Shortcut shortcut="cmd+S" />
</Button>

<Shortcut shortcut="ctrl+K" ontrigger={openSearch} />`;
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
                Renders key glyphs such as ⌘K. While it is mounted, pressing those keys clicks the
                button or link it sits in, or calls
                <Typography.InlineCode>ontrigger</Typography.InlineCode>.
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
            Join keys with <Typography.InlineCode>+</Typography.InlineCode>, as in
            <Typography.InlineCode>ctrl+shift+P</Typography.InlineCode>.
            <Typography.InlineCode>cmd</Typography.InlineCode>
            matches the Meta key only; use
            <Typography.InlineCode>ctrl</Typography.InlineCode>
            for Control. A Shortcut outside a button or link without
            <Typography.InlineCode>ontrigger</Typography.InlineCode>
            only displays. Keys typed into a field are ignored, except Enter and Escape in an input.
            A Shortcut inside an overlay that another overlay covers does not fire. The chip is
            hidden below the
            <Typography.InlineCode>sm</Typography.InlineCode>
            breakpoint, but the binding stays active.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </section>

    <!-- ─── Examples ──────────────────────────────────────────────── -->
    <section id="examples" class="scroll-mt-20 flex flex-col gap-10">
        <div>
            <Typography.H2 class="docs-section-heading">Examples</Typography.H2>
        </div>

        <div id="basic" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Basic</Typography.H3>
            <Typography.Text variant="supporting">
                A single key renders as one chip.
            </Typography.Text>
            <ComponentPreview code={BasicSrc}>
                <Basic />
            </ComponentPreview>
        </div>

        <div id="modifiers" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">With modifiers</Typography.H3>
            <Typography.Text variant="supporting">
                Modifier names such as <Typography.InlineCode>cmd</Typography.InlineCode> and
                <Typography.InlineCode>shift</Typography.InlineCode>
                render as their glyphs.
            </Typography.Text>
            <ComponentPreview code={ModifiersSrc}>
                <Modifiers />
            </ComponentPreview>
        </div>

        <div id="context" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">In a button</Typography.H3>
            <Typography.Text variant="supporting">
                Inside a button, pressing the keys clicks the button.
            </Typography.Text>
            <ComponentPreview code={ContextSrc}>
                <Context />
            </ComponentPreview>
        </div>
    </section>
</div>
