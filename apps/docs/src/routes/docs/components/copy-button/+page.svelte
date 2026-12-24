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
        PreviewOptions,
        PropGroup,
        PropRow,
        PropSegmented,
        PropSwitch
    } from '#lib/components/docs/index.js';
    import Basic from './examples/basic.svelte';
    import BasicSrc from './examples/basic.svelte?raw';
    import Hero from './examples/hero.svelte';
    import Variants from './examples/variants.svelte';
    import VariantsSrc from './examples/variants.svelte?raw';
    import {
        type CopyButtonSettings,
        type CopyButtonSize,
        type CopyButtonVariant,
        changedCopyButtonProps,
        copyButtonCode,
        copyButtonDefaults
    } from './playground/playground';

    type Option<T extends string> = {
        value: T;
        label: string;
    };

    const meta = getComponentDocMeta('copy-button');

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import { CopyButton } from '@sivir-ui/svelte/components/copy-button';

    const apiKey = 'sk_live_4f9a2c';
    const inviteUrl = 'https://example.com/invite/8f3k';
<\/script>

<CopyButton text="bun add @sivir-ui/svelte" />
<CopyButton text={apiKey} label="Copy key" variant="outline" />
<CopyButton text={inviteUrl} size="sm">Copy link</CopyButton>`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.

    const variantOptions: Option<CopyButtonVariant>[] = [
        {
            value: 'ghost',
            label: 'Ghost'
        },
        {
            value: 'outline',
            label: 'Outline'
        },
        {
            value: 'secondary',
            label: 'Secondary'
        }
    ];

    const sizeOptions: Option<CopyButtonSize>[] = [
        {
            value: 'icon',
            label: 'Icon'
        },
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

    let settings = $state<CopyButtonSettings>({
        ...copyButtonDefaults
    });

    const heroCode = $derived(copyButtonCode(settings));
    const changed = $derived(changedCopyButtonProps(settings));
    const morphKey = $derived(`${settings.variant}-${settings.size}`);
</script>

{#snippet heroControls()}
    <PreviewOptions label="Variant" options={variantOptions} bind:value={settings.variant} />
{/snippet}

{#snippet heroProps()}
    <PropGroup title="Appearance">
        <PropRow label="Size">
            <PropSegmented
                label="Size"
                size="sm"
                options={sizeOptions}
                bind:value={settings.size}
            />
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
                Copies its text on click. The icon turns into a check and the tooltip reads Copied
                for two seconds, then both revert.
            </Typography.Text>
        </header>

        <section id="hero" class="scroll-mt-20">
            <ComponentPreview code={heroCode} controls={heroControls} props={heroProps} {changed}>
                <PreviewMorph key={morphKey}>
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
            <Typography.InlineCode>text</Typography.InlineCode>
            is required. The button is icon-only by default, so
            <Typography.InlineCode>label</Typography.InlineCode>
            sets both the tooltip and the accessible name; to show a visible label, pass children
            and a text <Typography.InlineCode>size</Typography.InlineCode> such as
            <Typography.InlineCode>sm</Typography.InlineCode>.
            <Typography.InlineCode>tooltipDelay</Typography.InlineCode>
            (125ms by default) and <Typography.InlineCode>duration</Typography.InlineCode> (2000ms
            of copied state) tune the feedback, and
            <Typography.InlineCode>oncopy</Typography.InlineCode>
            fires after a successful write.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </DocsSection>

    <DocsSection id="examples" title="Examples">
        <DocsSubsection id="in-a-field" title="In a field">
            <Typography.Text variant="supporting">
                Place the button beside the text it copies.
            </Typography.Text>
            <ComponentPreview code={BasicSrc}>
                <Basic />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="variants" title="Variants">
            <Typography.Text variant="supporting">
                Ghost is the default; <Typography.InlineCode>outline</Typography.InlineCode> and
                <Typography.InlineCode>secondary</Typography.InlineCode>
                add a visible frame.
            </Typography.Text>
            <ComponentPreview code={VariantsSrc}>
                <Variants />
            </ComponentPreview>
        </DocsSubsection>
    </DocsSection>
</div>
