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

<div data-docs-page class="flex flex-col gap-16">
    <div class="flex flex-col gap-8">
        <header>
            <Typography.H1>{meta.title}</Typography.H1>
            <Typography.Text variant="lead" class="mt-2 max-w-[60ch]">
                Renders key glyphs such as ⌘K. While it is mounted, pressing those keys clicks the
                button or link it sits in, or calls
                <Typography.InlineCode>ontrigger</Typography.InlineCode>.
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
    </DocsSection>

    <DocsSection id="examples" title="Examples">
        <DocsSubsection id="basic" title="Basic">
            <Typography.Text variant="supporting">
                A single key renders as one chip.
            </Typography.Text>
            <ComponentPreview code={BasicSrc}>
                <Basic />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="modifiers" title="With modifiers">
            <Typography.Text variant="supporting">
                Modifier names such as <Typography.InlineCode>cmd</Typography.InlineCode> and
                <Typography.InlineCode>shift</Typography.InlineCode>
                render as their glyphs.
            </Typography.Text>
            <ComponentPreview code={ModifiersSrc}>
                <Modifiers />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="context" title="In a button">
            <Typography.Text variant="supporting">
                Inside a button, pressing the keys clicks the button.
            </Typography.Text>
            <ComponentPreview code={ContextSrc}>
                <Context />
            </ComponentPreview>
        </DocsSubsection>
    </DocsSection>
</div>
