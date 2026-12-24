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

<div data-docs-page class="flex flex-col gap-16">
    <div class="flex flex-col gap-8">
        <header>
            <Typography.H1>{meta.title}</Typography.H1>
            <Typography.Text variant="lead" class="mt-2 max-w-[60ch]">
                A single panel that expands and collapses. The trigger shows a chevron that turns
                when the panel opens, and the content lines up with the trigger's label.
            </Typography.Text>
        </header>

        <section id="hero" class="scroll-mt-20">
            <ComponentPreview code={heroCode} props={heroProps} {changed}>
                <Hero bind:open={settings.open} disabled={settings.disabled} />
            </ComponentPreview>
        </section>
    </div>

    <DocsSection id="installation" title="Installation">
        <InstallCommand slug={meta.slug} />
    </DocsSection>

    <DocsSection id="usage" title="Usage">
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
    </DocsSection>

    <DocsSection id="examples" title="Examples">
        <DocsSubsection id="default" title="Settings">
            <Typography.Text variant="supporting">
                Bind <Typography.InlineCode>open</Typography.InlineCode> to change the trigger label
                with the state.
            </Typography.Text>
            <ComponentPreview code={DefaultSrc}>
                <div class="w-full max-w-md">
                    <Default />
                </div>
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="faq" title="FAQ list">
            <Typography.Text variant="supporting">
                Root renders no element, so wrap each one in a div to add dividers.
            </Typography.Text>
            <ComponentPreview code={NestedSrc}>
                <div class="w-full max-w-md">
                    <Nested />
                </div>
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="disabled" title="Disabled">
            <Typography.Text variant="supporting">
                Set <Typography.InlineCode>disabled</Typography.InlineCode> on Root to keep a
                section closed.
            </Typography.Text>
            <ComponentPreview code={DisabledSrc}>
                <div class="w-full max-w-md">
                    <Disabled />
                </div>
            </ComponentPreview>
        </DocsSubsection>
    </DocsSection>
</div>
