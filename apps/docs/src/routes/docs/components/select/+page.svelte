<script lang="ts">
    import type { ButtonVariant } from '@sivir-ui/svelte/components/button';
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { getComponentDocMeta } from '#lib/component-docs.js';
    import {
        ComponentPreview,
        DocsSection,
        DocsSubsection,
        InstallCommand,
        PreviewMorph,
        PreviewOptions,
        PropGroup,
        PropRow,
        PropSegmented,
        PropSwitch
    } from '#lib/components/docs/index.js';
    import DynamicWidth from './examples/dynamic-width.svelte';
    import DynamicWidthSrc from './examples/dynamic-width.svelte?raw';
    import Hero from './examples/hero.svelte';
    import Placeholder from './examples/placeholder.svelte';
    import PlaceholderSrc from './examples/placeholder.svelte?raw';
    import Scrollable from './examples/scrollable.svelte';
    import ScrollableSrc from './examples/scrollable.svelte?raw';
    import {
        changedSelectProps,
        type SelectSettings,
        type SelectSize,
        selectCode,
        selectDefaults
    } from './playground/playground';

    const meta = getComponentDocMeta('select');

    const variantOptions: {
        value: ButtonVariant;
        label: string;
    }[] = [
        {
            value: 'outline',
            label: 'Outline'
        },
        {
            value: 'secondary',
            label: 'Secondary'
        },
        {
            value: 'ghost',
            label: 'Ghost'
        }
    ];

    const sizeOptions: {
        value: SelectSize;
        label: string;
    }[] = [
        {
            value: 'sm',
            label: 'Small'
        },
        {
            value: 'md',
            label: 'Default'
        },
        {
            value: 'lg',
            label: 'Large'
        }
    ];

    let settings = $state<SelectSettings>({
        ...selectDefaults
    });

    const heroCode = $derived(selectCode(settings));
    const changed = $derived(changedSelectProps(settings));

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import * as Select from '@sivir-ui/svelte/components/select';

    let role = $state('');
<\/script>

<Select.Root bind:value={role}>
    <Select.Trigger>
        <Select.Value placeholder="Choose a role" />
    </Select.Trigger>
    <Select.Content>
        <Select.Item value="designer">Designer</Select.Item>
        <Select.Item value="engineer">Engineer</Select.Item>
    </Select.Content>
</Select.Root>`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
</script>

{#snippet heroControls()}
    <PreviewOptions label="Variant" options={variantOptions} bind:value={settings.variant} />
{/snippet}

{#snippet heroProps()}
    <PropGroup title="Appearance">
        <PropRow label="Size">
            <PropSegmented label="Size" options={sizeOptions} bind:value={settings.size} />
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
                The menu opens with focus on the selected option, and arrow keys, Home, and End move
                between options. Use a Combobox when people need to search the list.
            </Typography.Text>
        </header>

        <section id="hero" class="scroll-mt-20">
            <ComponentPreview code={heroCode} controls={heroControls} props={heroProps} {changed}>
                <PreviewMorph key={`${settings.variant}-${settings.size}`}>
                    <Hero
                        variant={settings.variant}
                        size={settings.size}
                        disabled={settings.disabled}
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
            <Typography.InlineCode>Select.Root</Typography.InlineCode>; it is an empty string until
            an option is picked. An empty trigger shows the selected option's text. Add
            <Typography.InlineCode>Select.Value</Typography.InlineCode>
            inside it to set the placeholder. The selected option shows a trailing checkmark.
            Content caps its height and scrolls long lists; add a
            <Typography.InlineCode>max-h-*</Typography.InlineCode>
            class to change the cap.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </DocsSection>

    <DocsSection id="examples" title="Examples">
        <DocsSubsection id="placeholder" title="Placeholder">
            <Typography.Text variant="supporting">
                Put <Typography.InlineCode>Select.Value</Typography.InlineCode> in the trigger to
                show placeholder text until an option is picked.
            </Typography.Text>
            <ComponentPreview code={PlaceholderSrc}>
                <Placeholder />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="scrollable" title="Scrollable">
            <Typography.Text variant="supporting">
                Long lists scroll inside the default height cap; a
                <Typography.InlineCode>max-h-*</Typography.InlineCode>
                class on
                <Typography.InlineCode>Select.Content</Typography.InlineCode>
                overrides it.
            </Typography.Text>
            <ComponentPreview code={ScrollableSrc}>
                <Scrollable />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="dynamic-width" title="Dynamic width">
            <Typography.Text variant="supporting">
                Set <Typography.InlineCode>dynamic</Typography.InlineCode> on
                <Typography.InlineCode>Select.Content</Typography.InlineCode>
                to size the menu to its longest option.
            </Typography.Text>
            <ComponentPreview code={DynamicWidthSrc}>
                <DynamicWidth />
            </ComponentPreview>
        </DocsSubsection>
    </DocsSection>
</div>
