<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { getComponentDocMeta } from '#lib/component-docs.js';
    import DocsPager from '#lib/components/docs/docs-pager.svelte';
    import {
        ComponentPreview,
        InstallCommand,
        PreviewMorph,
        PropGroup,
        PropRow,
        PropSegmented,
        PropSwitch
    } from '#lib/components/docs/index.js';
    import Hero from './examples/hero.svelte';
    import Pace from './examples/pace.svelte';
    import PaceSrc from './examples/pace.svelte?raw';
    import ReadyState from './examples/ready-state.svelte';
    import ReadyStateSrc from './examples/ready-state.svelte?raw';
    import {
        changedSpinnerProps,
        type SpinnerSettings,
        type SpinnerSize,
        type SpinnerSpeed,
        spinnerCode,
        spinnerDefaults
    } from './playground/playground';

    const meta = getComponentDocMeta('spinner');

    const sizeOptions: {
        value: SpinnerSize;
        label: string;
    }[] = [
        {
            value: '12',
            label: '12'
        },
        {
            value: '16',
            label: '16'
        },
        {
            value: '20',
            label: '20'
        },
        {
            value: '24',
            label: '24'
        }
    ];

    const speedOptions: {
        value: SpinnerSpeed;
        label: string;
    }[] = [
        {
            value: '0.5',
            label: '0.5×'
        },
        {
            value: '1',
            label: '1×'
        },
        {
            value: '2',
            label: '2×'
        }
    ];

    let settings = $state<SpinnerSettings>({
        ...spinnerDefaults
    });

    const heroCode = $derived(spinnerCode(settings));
    const changed = $derived(changedSpinnerProps(settings));

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import { Spinner } from '@sivir-ui/svelte/components/spinner';

    let saved = $state(false);
<\/script>

<Spinner ready={saved} aria-hidden="true" />
<span>{saved ? 'Saved' : 'Saving'}</span>`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
</script>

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
    <PropGroup title="Motion">
        <PropRow label="Speed">
            <PropSegmented
                label="Speed"
                size="sm"
                options={speedOptions}
                bind:value={settings.speed}
            />
        </PropRow>
        <PropSwitch label="Curved" bind:checked={settings.curved} />
    </PropGroup>
    <PropGroup title="State">
        <PropSwitch label="Ready" bind:checked={settings.ready} />
    </PropGroup>
{/snippet}

<svelte:head>
    <title>{meta.pageTitle}</title>
    <meta name="description" content={meta.summary} />
</svelte:head>

<div data-docs-page class="flex flex-col gap-10">
    <header class="flex items-start justify-between gap-4">
        <div>
            <Typography.H1>{meta.title}</Typography.H1>
            <Typography.Text variant="lead" class="mt-2 max-w-2xl">
                A rotating loader icon, 16px by default. Set size in pixels to match the text next
                to it.
            </Typography.Text>
        </div>
        <DocsPager />
    </header>

    <section id="hero" class="scroll-mt-20 flex flex-col gap-4">
        <ComponentPreview code={heroCode} props={heroProps} {changed}>
            <PreviewMorph key={settings.size}>
                <Hero
                    size={Number(settings.size)}
                    speed={Number(settings.speed)}
                    curved={settings.curved}
                    ready={settings.ready}
                />
            </PreviewMorph>
        </ComponentPreview>
    </section>

    <section id="installation" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Installation</Typography.H2>
        <InstallCommand command={meta.install.cli} />
    </section>

    <section id="usage" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Usage</Typography.H2>
        <Typography.Text variant="supporting">
            Spinner has no role or live region. Put text next to it that describes the work, and set
            <Typography.InlineCode>aria-hidden</Typography.InlineCode>
            so screen readers skip the icon. Set
            <Typography.InlineCode>ready</Typography.InlineCode>
            when the work finishes. Set it back to false to show the spinner again.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </section>

    <section id="examples" class="scroll-mt-20 flex flex-col gap-10">
        <div>
            <Typography.H2 class="docs-section-heading">Examples</Typography.H2>
        </div>

        <div id="pace" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Speed and curved rotation</Typography.H3>
            <Typography.Text variant="supporting">
                <Typography.InlineCode>speed</Typography.InlineCode>
                multiplies the 850ms turn rate, and
                <Typography.InlineCode>curved</Typography.InlineCode>
                eases each turn instead of spinning at a constant rate.
            </Typography.Text>
            <ComponentPreview code={PaceSrc}>
                <Pace />
            </ComponentPreview>
        </div>

        <div id="ready-state" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Completion state</Typography.H3>
            <Typography.Text variant="supporting">
                Set <Typography.InlineCode>ready</Typography.InlineCode> to swap in a checkmark that
                holds for two seconds, then collapses.
            </Typography.Text>
            <ComponentPreview code={ReadyStateSrc}>
                <div class="w-full max-w-sm">
                    <ReadyState />
                </div>
            </ComponentPreview>
        </div>
    </section>
</div>
