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
    import Basic from './examples/basic.svelte';
    import BasicSrc from './examples/basic.svelte?raw';
    import Disabled from './examples/disabled.svelte';
    import DisabledSrc from './examples/disabled.svelte?raw';
    import Hero from './examples/hero.svelte';
    import Labeled from './examples/labeled.svelte';
    import LabeledSrc from './examples/labeled.svelte?raw';
    import {
        changedTextareaProps,
        type TextareaSettings,
        type TextareaVariant,
        textareaCode,
        textareaContent,
        textareaDefaults
    } from './playground/playground';

    const meta = getComponentDocMeta('textarea');

    const variantOptions: {
        value: TextareaVariant;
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

    let settings = $state<TextareaSettings>({
        ...textareaDefaults
    });
    let message = $state(textareaContent.value);

    const heroCode = $derived(textareaCode(settings));
    const changed = $derived(changedTextareaProps(settings));
    const morphKey = $derived(
        [settings.label, settings.description, settings.autoresize].join('-')
    );

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import { Textarea } from '@sivir-ui/svelte/components/textarea';

    let message = $state('');
<\/script>

<Textarea bind:value={message} autoresize label="Message" />`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
</script>

{#snippet heroControls()}
    <PreviewOptions label="Variant" options={variantOptions} bind:value={settings.variant} />
{/snippet}

{#snippet heroProps()}
    <PropGroup title="Content">
        <PropSwitch label="Label" bind:checked={settings.label} />
        <PropSwitch label="Description" bind:checked={settings.description} />
    </PropGroup>
    <PropGroup title="Behavior">
        <PropSwitch label="Autoresize" bind:checked={settings.autoresize} />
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
                Wraps a native textarea. It can grow with its content, and it can hold a toolbar
                inside its border for message composers.
            </Typography.Text>
        </div>
        <DocsPager />
    </header>

    <!-- ─── Hero Example ──────────────────────────────────────────── -->
    <section id="hero" class="scroll-mt-20 flex flex-col gap-4">
        <ComponentPreview code={heroCode} controls={heroControls} props={heroProps} {changed}>
            <PreviewMorph key={morphKey}>
                <div class="w-96 max-w-full">
                    <Hero
                        bind:value={message}
                        variant={settings.variant}
                        label={settings.label}
                        description={settings.description}
                        autoresize={settings.autoresize}
                        disabled={settings.disabled}
                    />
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
            Bind <Typography.InlineCode>value</Typography.InlineCode> to read the text. Add
            <Typography.InlineCode>autoresize</Typography.InlineCode>
            to grow the field with its content instead of showing a resize handle. Children render
            below the text inside the same border, which fits a send button or toolbar.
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
                Link a live character count to the field with
                <Typography.InlineCode>aria-describedby</Typography.InlineCode>.
            </Typography.Text>
            <ComponentPreview code={BasicSrc}>
                <div class="w-full max-w-sm">
                    <Basic />
                </div>
            </ComponentPreview>
        </div>

        <div id="labeled" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">
                With label and description
            </Typography.H3>
            <Typography.Text variant="supporting">
                Pass <Typography.InlineCode>label</Typography.InlineCode> and
                <Typography.InlineCode>description</Typography.InlineCode>
                to name and explain the field.
            </Typography.Text>
            <ComponentPreview code={LabeledSrc}>
                <div class="w-full max-w-sm">
                    <Labeled />
                </div>
            </ComponentPreview>
        </div>

        <div id="disabled" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Disabled</Typography.H3>
            <Typography.Text variant="supporting">
                A disabled field shows its value but cannot be edited.
            </Typography.Text>
            <ComponentPreview code={DisabledSrc}>
                <div class="w-full max-w-sm">
                    <Disabled />
                </div>
            </ComponentPreview>
        </div>
    </section>
</div>
