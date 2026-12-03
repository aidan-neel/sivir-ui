<script lang="ts">
    import type { ButtonVariant } from '@sivir-ui/svelte/components/button';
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
        PropRow,
        PropSegmented
    } from '#lib/components/docs/index.js';
    import Disabled from './examples/disabled.svelte';
    import DisabledSrc from './examples/disabled.svelte?raw';
    import Hero from './examples/hero.svelte';
    import IconGroup from './examples/icon-group.svelte';
    import IconGroupSrc from './examples/icon-group.svelte?raw';
    import LeadingIcon from './examples/leading-icon.svelte';
    import LeadingIconSrc from './examples/leading-icon.svelte?raw';
    import Link from './examples/link.svelte';
    import LinkSrc from './examples/link.svelte?raw';
    import Status from './examples/status.svelte';
    import StatusSrc from './examples/status.svelte?raw';
    import TrailingIcon from './examples/trailing-icon.svelte';
    import TrailingIconSrc from './examples/trailing-icon.svelte?raw';
    import { type PlaygroundSize, playgroundCode } from './playground/playground';

    const meta = getComponentDocMeta('button');

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import { Button, type ButtonStatus } from '@sivir-ui/svelte/components/button';

    let status = $state<ButtonStatus>('idle');

    async function publish() {
        status = 'loading';
        const response = await fetch('/api/publish', { method: 'POST' });
        status = response.ok ? 'success' : 'error';
    }
<\/script>

<Button {status} loadingLabel="Publishing…" successLabel="Published" onclick={publish}>
    Publish
</Button>`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.

    const variantOptions: {
        value: ButtonVariant;
        label: string;
    }[] = [
        {
            value: 'primary',
            label: 'Primary'
        },
        {
            value: 'secondary',
            label: 'Secondary'
        },
        {
            value: 'outline',
            label: 'Outline'
        },
        {
            value: 'ghost',
            label: 'Ghost'
        },
        {
            value: 'quiet',
            label: 'Quiet'
        },
        {
            value: 'destructive',
            label: 'Destructive'
        },
        {
            value: 'panel',
            label: 'Panel'
        }
    ];

    const sizeOptions: {
        value: PlaygroundSize;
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

    let variant = $state<ButtonVariant>('primary');
    let size = $state<PlaygroundSize>('md');

    const heroCode = $derived(
        playgroundCode({
            example: 'default',
            variant,
            size
        })
    );
</script>

{#snippet playgroundControls()}
    <PreviewOptions label="Variant" options={variantOptions} bind:value={variant} />
{/snippet}

{#snippet playgroundProps()}
    <PropGroup title="Appearance">
        <PropRow label="Size">
            <PropSegmented label="Size" options={sizeOptions} bind:value={size} />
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
                Renders a button element, or a link when you pass href. Defaults to the primary
                variant at medium size.
            </Typography.Text>
        </div>
        <DocsPager />
    </header>

    <!-- ─── Hero Example ──────────────────────────────────────────── -->
    <section id="hero" class="scroll-mt-20 flex flex-col gap-4">
        <ComponentPreview
            code={heroCode}
            controls={playgroundControls}
            props={playgroundProps}
            changed={size === 'md' ? 0 : 1}
        >
            <PreviewMorph key={`${variant}-${size}`}>
                <Hero {variant} {size} />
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
            Set <Typography.InlineCode>status</Typography.InlineCode> to
            <Typography.InlineCode>loading</Typography.InlineCode>,
            <Typography.InlineCode>success</Typography.InlineCode>, or
            <Typography.InlineCode>error</Typography.InlineCode>
            for async feedback, then back to
            <Typography.InlineCode>idle</Typography.InlineCode>. The button resizes to fit each
            label and animates between widths, and status labels fade in letter by letter. Clicks
            are ignored while loading. The default labels are Loading…, Done, and Try again.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </section>

    <section id="examples" class="scroll-mt-20 flex flex-col gap-10">
        <Typography.H2 class="docs-section-heading">Examples</Typography.H2>

        <div id="leading-icon" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Leading icon</Typography.H3>
            <Typography.Text variant="supporting">
                Place an icon before the label; the button spaces its children.
            </Typography.Text>
            <ComponentPreview code={LeadingIconSrc}>
                <LeadingIcon />
            </ComponentPreview>
        </div>

        <div id="trailing-icon" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Trailing icon</Typography.H3>
            <Typography.Text variant="supporting">
                Place an icon after the label to point forward.
            </Typography.Text>
            <ComponentPreview code={TrailingIconSrc}>
                <TrailingIcon />
            </ComponentPreview>
        </div>

        <div id="status" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Status</Typography.H3>
            <Typography.Text variant="supporting">
                Set <Typography.InlineCode>status</Typography.InlineCode> to
                <Typography.InlineCode>loading</Typography.InlineCode>, then
                <Typography.InlineCode>success</Typography.InlineCode>
                or
                <Typography.InlineCode>error</Typography.InlineCode>, for async feedback.
            </Typography.Text>
            <ComponentPreview code={StatusSrc}>
                <Status />
            </ComponentPreview>
        </div>

        <div id="link" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">As link</Typography.H3>
            <Typography.Text variant="supporting">
                Pass <Typography.InlineCode>href</Typography.InlineCode> to render an anchor styled
                as a button.
            </Typography.Text>
            <ComponentPreview code={LinkSrc}>
                <Link />
            </ComponentPreview>
        </div>

        <div id="disabled" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Disabled</Typography.H3>
            <Typography.Text variant="supporting">
                Set <Typography.InlineCode>disabled</Typography.InlineCode> to block clicks and dim
                the button.
            </Typography.Text>
            <ComponentPreview code={DisabledSrc}>
                <Disabled />
            </ComponentPreview>
        </div>

        <div id="icon-group" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Icon group</Typography.H3>
            <Typography.Text variant="supporting">
                Give icon-only buttons an
                <Typography.InlineCode>aria-label</Typography.InlineCode>
                so screen readers can name them.
            </Typography.Text>
            <ComponentPreview code={IconGroupSrc}>
                <IconGroup />
            </ComponentPreview>
        </div>
    </section>
</div>
