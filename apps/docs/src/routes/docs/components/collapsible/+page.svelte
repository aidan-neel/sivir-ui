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
    import Default from './examples/default.svelte';
    import DefaultSrc from './examples/default.svelte?raw';
    import Disabled from './examples/disabled.svelte';
    import DisabledSrc from './examples/disabled.svelte?raw';
    import Hero from './examples/hero.svelte';
    import Nested from './examples/nested.svelte';
    import NestedSrc from './examples/nested.svelte?raw';
    import {
        type CollapsibleSettings,
        changedCollapsibleProps,
        collapsibleCode,
        collapsibleDefaults
    } from './playground/playground';

    const meta = getComponentDocMeta('collapsible');

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import * as Collapsible from '@sivir-ui/svelte/components/collapsible';

    let open = $state(false);
<\/script>

<Collapsible.Root bind:open>
    <Collapsible.Trigger>Order details</Collapsible.Trigger>
    <Collapsible.Content>3 items, shipped March 4.</Collapsible.Content>
</Collapsible.Root>`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.

    let settings = $state<CollapsibleSettings>({
        ...collapsibleDefaults
    });

    const heroCode = $derived(collapsibleCode(settings));
    const changed = $derived(changedCollapsibleProps(settings));
</script>

{#snippet heroProps()}
    <PropGroup title="State">
        <PropSwitch label="Open" bind:checked={settings.open} />
        <PropSwitch label="Disabled" bind:checked={settings.disabled} />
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
                A single panel that expands and collapses. The trigger shows a chevron that turns
                when the panel opens, and the content lines up with the trigger's label.
            </Typography.Text>
        </div>
        <DocsPager />
    </header>

    <!-- ─── Hero Example ──────────────────────────────────────────── -->
    <section id="hero" class="scroll-mt-20 flex flex-col gap-4">
        <ComponentPreview code={heroCode} props={heroProps} {changed}>
            <Hero bind:open={settings.open} disabled={settings.disabled} />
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
            Bind <Typography.InlineCode>open</Typography.InlineCode> to read or set the state; it
            starts as
            <Typography.InlineCode>false</Typography.InlineCode>, and
            <Typography.InlineCode>disabled</Typography.InlineCode>
            on Root disables the trigger. Trigger draws its own chevron and Content lines up with
            its label, so pass plain text without extra padding. Root renders no element; wrap it in
            a
            <Typography.InlineCode>div</Typography.InlineCode>
            when a list needs dividers.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </section>

    <!-- ─── Examples ──────────────────────────────────────────────── -->
    <section id="examples" class="scroll-mt-20 flex flex-col gap-10">
        <Typography.H2 class="docs-section-heading">Examples</Typography.H2>

        <div id="default" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Settings</Typography.H3>
            <Typography.Text variant="supporting">
                Bind <Typography.InlineCode>open</Typography.InlineCode> to change the trigger label
                with the state.
            </Typography.Text>
            <ComponentPreview code={DefaultSrc}>
                <div class="w-full max-w-md">
                    <Default />
                </div>
            </ComponentPreview>
        </div>

        <div id="faq" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">FAQ list</Typography.H3>
            <Typography.Text variant="supporting">
                Root renders no element, so wrap each one in a div to add dividers.
            </Typography.Text>
            <ComponentPreview code={NestedSrc}>
                <div class="w-full max-w-md">
                    <Nested />
                </div>
            </ComponentPreview>
        </div>

        <div id="disabled" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Disabled</Typography.H3>
            <Typography.Text variant="supporting">
                Set <Typography.InlineCode>disabled</Typography.InlineCode> on Root to keep a
                section closed.
            </Typography.Text>
            <ComponentPreview code={DisabledSrc}>
                <div class="w-full max-w-md">
                    <Disabled />
                </div>
            </ComponentPreview>
        </div>
    </section>
</div>
