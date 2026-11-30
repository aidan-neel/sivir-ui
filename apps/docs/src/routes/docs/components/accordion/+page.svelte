<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { getComponentDocMeta } from '#lib/component-docs.js';
    import DocsPager from '#lib/components/docs/docs-pager.svelte';
    import {
        ComponentPreview,
        InstallCommand,
        PropGroup,
        PropRow,
        PropSegmented,
        PropSwitch
    } from '#lib/components/docs/index.js';

    import Hero from './examples/hero.svelte';
    import MultipleMode from './examples/multiple-mode.svelte';
    import MultipleModeSrc from './examples/multiple-mode.svelte?raw';
    import SingleMode from './examples/single-mode.svelte';
    import SingleModeSrc from './examples/single-mode.svelte?raw';
    import {
        type AccordionSettings,
        type AccordionType,
        accordionCode,
        accordionDefaults,
        changedAccordionProps
    } from './playground/playground';

    const meta = getComponentDocMeta('accordion');

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import * as Accordion from '@sivir-ui/svelte/components/accordion';
<\/script>

<Accordion.Root type="single" value="shipping">
    <Accordion.Item value="shipping">
        <Accordion.Trigger>Shipping</Accordion.Trigger>
        <Accordion.Content>Orders ship within two business days.</Accordion.Content>
    </Accordion.Item>
    <Accordion.Item value="returns">
        <Accordion.Trigger>Returns</Accordion.Trigger>
        <Accordion.Content>Return unworn items within 30 days.</Accordion.Content>
    </Accordion.Item>
</Accordion.Root>`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.

    const typeOptions: {
        value: AccordionType;
        label: string;
    }[] = [
        {
            value: 'single',
            label: 'Single'
        },
        {
            value: 'multiple',
            label: 'Multiple'
        }
    ];

    let settings = $state<AccordionSettings>({
        ...accordionDefaults
    });

    const heroCode = $derived(accordionCode(settings));
    const changed = $derived(changedAccordionProps(settings));
</script>

{#snippet heroProps()}
    <PropGroup title="Behavior">
        <PropRow label="Type">
            <PropSegmented label="Type" options={typeOptions} bind:value={settings.type} />
        </PropRow>
        {#if settings.type === 'single'}
            <PropSwitch label="Collapsible" bind:checked={settings.collapsible} />
        {/if}
    </PropGroup>
    <PropGroup title="State">
        <PropSwitch label="Disable last item" bind:checked={settings.disabled} />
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
                A vertical stack of collapsible sections. With
                <Typography.InlineCode>type="single"</Typography.InlineCode>, the default, opening a
                section closes the open one. With
                <Typography.InlineCode>type="multiple"</Typography.InlineCode>, any number can stay
                open.
            </Typography.Text>
        </div>
        <DocsPager />
    </header>

    <!-- ─── Hero Example ──────────────────────────────────────────── -->
    <section id="hero" class="scroll-mt-20 flex flex-col gap-4">
        <ComponentPreview code={heroCode} props={heroProps} {changed}>
            <Hero
                type={settings.type}
                collapsible={settings.collapsible}
                disabled={settings.disabled}
            />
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
            Give each Item a unique <Typography.InlineCode>value</Typography.InlineCode>. Root's
            bindable <Typography.InlineCode>value</Typography.InlineCode> holds the open items: a
            string in single mode, an array of strings in multiple mode. In single mode, clicking
            the open item closes it unless you set
            <Typography.InlineCode>{'collapsible={false}'}</Typography.InlineCode>.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </section>

    <!-- ─── Examples ──────────────────────────────────────────────── -->
    <section id="examples" class="scroll-mt-20 flex flex-col gap-10">
        <Typography.H2 class="docs-section-heading">Examples</Typography.H2>

        <div id="single-mode" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Single mode</Typography.H3>
            <Typography.Text variant="supporting">
                One section opens at a time;
                <Typography.InlineCode>{'collapsible={false}'}</Typography.InlineCode>
                keeps one open.
            </Typography.Text>
            <ComponentPreview code={SingleModeSrc}>
                <div class="w-full max-w-md">
                    <SingleMode />
                </div>
            </ComponentPreview>
        </div>

        <div id="multiple-mode" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Multiple mode</Typography.H3>
            <Typography.Text variant="supporting">
                With <Typography.InlineCode>type="multiple"</Typography.InlineCode>, any number of
                sections can stay open.
            </Typography.Text>
            <ComponentPreview code={MultipleModeSrc}>
                <div class="w-full max-w-md">
                    <MultipleMode />
                </div>
            </ComponentPreview>
        </div>
    </section>
</div>
