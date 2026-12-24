<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { getComponentDocMeta } from '#lib/component-docs.js';
    import {
        ComponentPreview,
        DocsSection,
        DocsSubsection,
        InstallCommand,
        PreviewMorph,
        PropGroup,
        PropSwitch
    } from '#lib/components/docs/index.js';
    import Descriptions from './examples/descriptions.svelte';
    import DescriptionsSrc from './examples/descriptions.svelte?raw';
    import Disabled from './examples/disabled.svelte';
    import DisabledSrc from './examples/disabled.svelte?raw';
    import Hero from './examples/hero.svelte';
    import {
        changedRadioGroupProps,
        type RadioGroupSettings,
        radioGroupCode,
        radioGroupDefaults
    } from './playground/playground';

    const meta = getComponentDocMeta('radio-group');

    let settings = $state<RadioGroupSettings>({
        ...radioGroupDefaults
    });
    let value = $state('default');

    const heroCode = $derived(radioGroupCode(settings));
    const changed = $derived(changedRadioGroupProps(settings));

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import * as RadioGroup from '@sivir-ui/svelte/components/radio-group';

    let plan = $state('free');
<\/script>

<RadioGroup.Root bind:value={plan} name="plan">
    <RadioGroup.Item value="free" label="Free" />
    <RadioGroup.Item value="pro" label="Pro" />
</RadioGroup.Root>`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
</script>

{#snippet heroProps()}
    <PropGroup title="Content">
        <PropSwitch label="Descriptions" bind:checked={settings.descriptions} />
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
                Each item renders a native radio input with an optional label and description.
                Selecting an option fills its ring from the center while the previous choice clears,
                and with a shared name, arrow keys move the selection within the group.
            </Typography.Text>
        </header>

        <section id="hero" class="scroll-mt-20">
            <ComponentPreview code={heroCode} props={heroProps} {changed}>
                <PreviewMorph key={String(settings.descriptions)}>
                    <Hero
                        bind:value
                        disabled={settings.disabled}
                        descriptions={settings.descriptions}
                    />
                </PreviewMorph>
            </ComponentPreview>
        </section>
    </div>

    <DocsSection id="installation" title="Installation">
        <InstallCommand slug={meta.slug} />
    </DocsSection>

    <DocsSection id="usage" title="Usage">
        <Typography.Text variant="supporting">
            Bind <Typography.InlineCode>value</Typography.InlineCode> on
            <Typography.InlineCode>RadioGroup.Root</Typography.InlineCode>
            and give it a <Typography.InlineCode>name</Typography.InlineCode>. Each item's input id
            defaults to <Typography.InlineCode>radio-</Typography.InlineCode> plus its value, so
            pass
            <Typography.InlineCode>id</Typography.InlineCode>
            when two groups on one page share values. A
            <Typography.InlineCode>description</Typography.InlineCode>
            is linked to its input, so screen readers announce it with the option.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </DocsSection>

    <DocsSection id="examples" title="Examples">
        <DocsSubsection id="descriptions" title="With descriptions">
            <Typography.Text variant="supporting">
                Add a description under each option; screen readers announce it with the label.
            </Typography.Text>
            <ComponentPreview code={DescriptionsSrc}>
                <Descriptions />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="disabled" title="Disabled">
            <Typography.Text variant="supporting">
                Disable the whole group while a choice can't change.
            </Typography.Text>
            <ComponentPreview code={DisabledSrc}>
                <Disabled />
            </ComponentPreview>
        </DocsSubsection>
    </DocsSection>
</div>
