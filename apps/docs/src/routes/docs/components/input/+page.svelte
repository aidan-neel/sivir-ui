<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { getComponentDocMeta } from '#lib/component-docs.js';
    import DocsPager from '#lib/components/docs/docs-pager.svelte';
    import {
        ComponentPreview,
        InstallCommand,
        PreviewMorph,
        PreviewOptions,
        PropGroup,
        PropSwitch
    } from '#lib/components/docs/index.js';

    import Adornments from './examples/adornments.svelte';
    import AdornmentsSrc from './examples/adornments.svelte?raw';
    import Hero from './examples/hero.svelte';
    import Validation from './examples/validation.svelte';
    import ValidationSrc from './examples/validation.svelte?raw';
    import {
        changedInputProps,
        type InputSettings,
        type InputVariant,
        inputCode,
        inputDefaults
    } from './playground/playground';

    const meta = getComponentDocMeta('input');

    const variantOptions: {
        value: InputVariant;
        label: string;
    }[] = [
        {
            value: 'outline',
            label: 'Outline'
        },
        {
            value: 'secondary',
            label: 'Secondary'
        }
    ];

    let settings = $state<InputSettings>({
        ...inputDefaults
    });
    let email = $state('');

    const heroCode = $derived(inputCode(settings));
    const changed = $derived(changedInputProps(settings));
    const morphKey = $derived([settings.label, settings.description, settings.leading].join('-'));

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import { Input } from '@sivir-ui/svelte/components/input';

    let email = $state('');
<\/script>

<Input bind:value={email} type="email" label="Email" placeholder="you@example.com" />`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
</script>

{#snippet variantControl()}
    <PreviewOptions label="Variant" options={variantOptions} bind:value={settings.variant} />
{/snippet}

{#snippet inputProps()}
    <PropGroup title="Content">
        <PropSwitch label="Label" bind:checked={settings.label} />
        <PropSwitch label="Description" bind:checked={settings.description} />
        <PropSwitch label="Leading icon" bind:checked={settings.leading} />
    </PropGroup>
    <PropGroup title="State">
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
                Wraps a native input and forwards its attributes, so type, required, pattern, and
                autocomplete work as usual. Choose the outline or secondary variant.
            </Typography.Text>
        </div>
        <DocsPager />
    </header>

    <!-- ─── Hero Example ──────────────────────────────────────────── -->
    <section id="hero" class="scroll-mt-20 flex flex-col gap-4">
        <ComponentPreview code={heroCode} controls={variantControl} props={inputProps} {changed}>
            <PreviewMorph key={morphKey}>
                <div class="w-[min(20rem,calc(100vw-5rem))]">
                    <Hero {settings} bind:value={email} />
                </div>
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
            Bind <Typography.InlineCode>value</Typography.InlineCode> to read the text. Setting
            <Typography.InlineCode>label</Typography.InlineCode>
            wraps the field in a
            <Typography.InlineCode>&lt;label&gt;</Typography.InlineCode>, so you don't need a
            separate one.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </section>

    <!-- ─── Examples ──────────────────────────────────────────────── -->
    <section id="examples" class="scroll-mt-20 flex flex-col gap-10">
        <div>
            <Typography.H2 class="docs-section-heading">Examples</Typography.H2>
        </div>

        <div id="adornments" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Adornments</Typography.H3>
            <Typography.Text variant="supporting">
                Put icons, units, or a fixed suffix inside a text field with the
                <Typography.InlineCode>leading</Typography.InlineCode>
                and
                <Typography.InlineCode>trailing</Typography.InlineCode>
                snippets.
            </Typography.Text>
            <ComponentPreview code={AdornmentsSrc}>
                <div class="w-full max-w-xs">
                    <Adornments />
                </div>
            </ComponentPreview>
        </div>

        <div id="validation" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Validation</Typography.H3>
            <Typography.Text variant="supporting">
                Use native constraints and read validity through
                <Typography.InlineCode>bind:element</Typography.InlineCode>
                to show errors after blur or submit.
            </Typography.Text>
            <ComponentPreview code={ValidationSrc}>
                <div class="w-full max-w-md">
                    <Validation />
                </div>
            </ComponentPreview>
        </div>
    </section>
</div>
