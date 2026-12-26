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
        PropRow,
        PropSegmented,
        PropSwitch
    } from '#lib/components/docs/index.js';
    import Hero from './examples/hero.svelte';
    import Multiple from './examples/multiple.svelte';
    import MultipleSrc from './examples/multiple.svelte?raw';
    import Single from './examples/single.svelte';
    import SingleSrc from './examples/single.svelte?raw';
    import {
        changedToggleGroupProps,
        type ToggleGroupSettings,
        type ToggleGroupType,
        toggleGroupCode,
        toggleGroupDefaults
    } from './playground/playground';

    const meta = getComponentDocMeta('toggle-group');

    const typeOptions: {
        value: ToggleGroupType;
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

    let settings = $state<ToggleGroupSettings>({
        ...toggleGroupDefaults
    });
    let singleValue = $state<string | string[] | undefined>('center');
    let multipleValue = $state<string | string[] | undefined>(['center']);

    const heroCode = $derived(toggleGroupCode(settings));
    const changed = $derived(changedToggleGroupProps(settings));

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import * as ToggleGroup from '@sivir-ui/svelte/components/toggle-group';

    let alignment = $state('center');
<\/script>

<ToggleGroup.Root type="single" bind:value={alignment}>
    <ToggleGroup.Item value="left">Left</ToggleGroup.Item>
    <ToggleGroup.Item value="center">Center</ToggleGroup.Item>
    <ToggleGroup.Item value="right">Right</ToggleGroup.Item>
</ToggleGroup.Root>`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
</script>

{#snippet heroProps()}
    <PropGroup title="Behavior">
        <PropRow label="Type">
            <PropSegmented label="Type" options={typeOptions} bind:value={settings.type} />
        </PropRow>
    </PropGroup>
    <PropGroup title="State">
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
                In single mode, pressing an item releases the others, and pressing the active item
                clears the value. In multiple mode, each item toggles in and out of an array.
            </Typography.Text>
        </header>

        <section id="hero" class="scroll-mt-20">
            <ComponentPreview code={heroCode} props={heroProps} {changed}>
                {#if settings.type === 'multiple'}
                    <Hero type="multiple" disabled={settings.disabled} bind:value={multipleValue} />
                {:else}
                    <Hero type="single" disabled={settings.disabled} bind:value={singleValue} />
                {/if}
            </ComponentPreview>
        </section>
    </div>

    <DocsSection id="installation" title="Installation">
        <InstallCommand slug={meta.slug} />
    </DocsSection>

    <DocsSection id="usage" title="Usage">
        <Typography.Text variant="supporting">
            Every Item needs a unique <Typography.InlineCode>value</Typography.InlineCode>. Bind
            <Typography.InlineCode>value</Typography.InlineCode>
            on Root: a string for
            <Typography.InlineCode>single</Typography.InlineCode>
            (the default), a string array for
            <Typography.InlineCode>multiple</Typography.InlineCode>. Icon-only items need an
            <Typography.InlineCode>aria-label</Typography.InlineCode>.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </DocsSection>

    <DocsSection id="examples" title="Examples">
        <DocsSubsection id="single" title="Single select">
            <Typography.Text variant="supporting">
                With <Typography.InlineCode>type="single"</Typography.InlineCode>, pressing an item
                releases the others.
            </Typography.Text>
            <ComponentPreview code={SingleSrc}>
                <Single />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="multiple" title="Multiple select">
            <Typography.Text variant="supporting">
                With <Typography.InlineCode>type="multiple"</Typography.InlineCode>, any number of
                items can stay pressed.
            </Typography.Text>
            <ComponentPreview code={MultipleSrc}>
                <Multiple />
            </ComponentPreview>
        </DocsSubsection>
    </DocsSection>
</div>
