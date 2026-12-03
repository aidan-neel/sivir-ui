<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import type { ColorFormat } from '@sivir-ui/svelte/components/color-picker';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { getComponentDocMeta } from '#lib/component-docs.js';
    import DocsPager from '#lib/components/docs/docs-pager.svelte';
    import {
        ComponentPreview,
        InstallCommand,
        PreviewMorph,
        PreviewOptions,
        PropGroup,
        PropRow,
        PropSegmented,
        PropSwitch
    } from '#lib/components/docs/index.js';
    import Default from './examples/default.svelte';
    import DefaultSrc from './examples/default.svelte?raw';
    import Formats from './examples/formats.svelte';
    import FormatsSrc from './examples/formats.svelte?raw';
    import Hero from './examples/hero.svelte';
    import WithPresets from './examples/with-presets.svelte';
    import WithPresetsSrc from './examples/with-presets.svelte?raw';
    import {
        type ColorPickerSettings,
        type ColorPickerTriggerVariant,
        changedColorPickerProps,
        colorPickerCode,
        colorPickerDefaults
    } from './playground/playground';

    type Option<T extends string> = {
        value: T;
        label: string;
    };

    const meta = getComponentDocMeta('color-picker');

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import * as ColorPicker from '@sivir-ui/svelte/components/color-picker';

    let value = $state('#5e6ad2');
<\/script>

<ColorPicker.Root bind:value format="hsl">
    <ColorPicker.Trigger />
    <ColorPicker.Content />
</ColorPicker.Root>`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.

    const variantOptions: Option<ColorPickerTriggerVariant>[] = [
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

    const formatOptions: Option<ColorFormat>[] = [
        {
            value: 'hsl',
            label: 'HSL'
        },
        {
            value: 'rgb',
            label: 'RGB'
        },
        {
            value: 'hsv',
            label: 'HSV'
        }
    ];

    let settings = $state<ColorPickerSettings>({
        ...colorPickerDefaults
    });
    let color = $state('#5e6ad2');

    const heroCode = $derived(colorPickerCode(settings));
    const changed = $derived(changedColorPickerProps(settings));
</script>

{#snippet heroControls()}
    <PreviewOptions label="Variant" options={variantOptions} bind:value={settings.variant} />
{/snippet}

{#snippet heroProps()}
    <PropGroup title="Content">
        <PropSwitch label="Label" bind:checked={settings.label} />
        <PropSwitch label="Preset swatches" bind:checked={settings.presets} />
    </PropGroup>
    <PropGroup title="Behavior">
        <PropRow label="Format">
            <PropSegmented label="Format" options={formatOptions} bind:value={settings.format} />
        </PropRow>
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
                The trigger opens a popover with a color area, hue strip, hex field, and channel
                sliders. Edits come back as a lowercase hex string.
            </Typography.Text>
        </div>
        <DocsPager />
    </header>

    <!-- ─── Hero Example ──────────────────────────────────────────── -->
    <section id="hero" class="scroll-mt-20 flex flex-col gap-4">
        <ComponentPreview code={heroCode} controls={heroControls} props={heroProps} {changed}>
            <PreviewMorph key={`${settings.variant}-${settings.label}`}>
                <Hero
                    bind:color
                    variant={settings.variant}
                    format={settings.format}
                    label={settings.label}
                    presets={settings.presets}
                />
            </PreviewMorph>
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
            Bind <Typography.InlineCode>value</Typography.InlineCode> on Root, or pass
            <Typography.InlineCode>value</Typography.InlineCode>
            with
            <Typography.InlineCode>onValueChange</Typography.InlineCode>.
            <Typography.InlineCode>format</Typography.InlineCode>
            picks the slider set:
            <Typography.InlineCode>hsl</Typography.InlineCode>
            (default),
            <Typography.InlineCode>rgb</Typography.InlineCode>, or
            <Typography.InlineCode>hsv</Typography.InlineCode>. Arrow keys move the color area and
            hue strip, Shift moves them in steps of 10, and where the EyeDropper API is supported
            the pipette in the hex field picks a color from anywhere on screen.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </section>

    <!-- ─── Examples ──────────────────────────────────────────────── -->
    <section id="examples" class="scroll-mt-20 flex flex-col gap-10">
        <Typography.H2 class="docs-section-heading">Examples</Typography.H2>

        <div id="default" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Default</Typography.H3>
            <Typography.Text variant="supporting">
                Pass <Typography.InlineCode>value</Typography.InlineCode> with
                <Typography.InlineCode>onValueChange</Typography.InlineCode>, and a
                <Typography.InlineCode>label</Typography.InlineCode>
                for the trigger.
            </Typography.Text>
            <ComponentPreview code={DefaultSrc}>
                <div class="w-full max-w-sm">
                    <Default />
                </div>
            </ComponentPreview>
        </div>

        <div id="formats" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Channel formats</Typography.H3>
            <Typography.Text variant="supporting">
                <Typography.InlineCode>format</Typography.InlineCode>
                picks HSL, RGB, or HSV sliders.
            </Typography.Text>
            <ComponentPreview code={FormatsSrc}>
                <Formats />
            </ComponentPreview>
        </div>

        <div id="with-presets" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">With preset swatches</Typography.H3>
            <Typography.Text variant="supporting">
                Pass <Typography.InlineCode>options</Typography.InlineCode> to offer preset
                swatches.
            </Typography.Text>
            <ComponentPreview code={WithPresetsSrc}>
                <WithPresets />
            </ComponentPreview>
        </div>
    </section>
</div>
