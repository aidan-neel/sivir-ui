<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import type { TooltipPlacement } from '@sivir-ui/svelte/components/tooltip';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { getComponentDocMeta } from '#lib/component-docs.js';
    import DocsPager from '#lib/components/docs/docs-pager.svelte';
    import {
        ComponentPreview,
        InstallCommand,
        PreviewExamples,
        PropGroup,
        PropRow,
        PropSegmented,
        PropSwitch
    } from '#lib/components/docs/index.js';
    import Bottom from './examples/bottom.svelte';
    import BottomSrc from './examples/bottom.svelte?raw';
    import Hero from './examples/hero.svelte';
    import Right from './examples/right.svelte';
    import RightSrc from './examples/right.svelte?raw';
    import Top from './examples/top.svelte';
    import TopSrc from './examples/top.svelte?raw';
    import {
        changedTooltipProps,
        type TooltipDelay,
        type TooltipSettings,
        tooltipCode,
        tooltipDefaults
    } from './playground/playground';

    const meta = getComponentDocMeta('tooltip');

    const placementOptions: {
        value: TooltipPlacement;
        label: string;
    }[] = [
        {
            value: 'top',
            label: 'Top'
        },
        {
            value: 'right',
            label: 'Right'
        },
        {
            value: 'bottom',
            label: 'Bottom'
        },
        {
            value: 'left',
            label: 'Left'
        }
    ];

    const delayOptions: {
        value: TooltipDelay;
        label: string;
    }[] = [
        {
            value: '0',
            label: '0ms'
        },
        {
            value: '125',
            label: '125ms'
        },
        {
            value: '300',
            label: '300ms'
        },
        {
            value: '700',
            label: '700ms'
        }
    ];

    let settings = $state<TooltipSettings>({
        ...tooltipDefaults
    });

    const heroCode = $derived(tooltipCode(settings));
    const changed = $derived(changedTooltipProps(settings));

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Tooltip from '@sivir-ui/svelte/components/tooltip';

<\/script>

<Tooltip.Root>
    <Tooltip.Trigger>
        <Button variant="outline">Share</Button>
    </Tooltip.Trigger>
    <Tooltip.Content>Copy a link to this page</Tooltip.Content>
</Tooltip.Root>`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
</script>

{#snippet heroProps()}
    <PropGroup title="Position">
        <PropRow label="Placement">
            <PropSegmented
                label="Placement"
                size="sm"
                options={placementOptions}
                bind:value={settings.placement}
            />
        </PropRow>
    </PropGroup>
    <PropGroup title="Behavior">
        <PropRow label="Delay">
            <PreviewExamples
                label="Delay"
                size="sm"
                options={delayOptions}
                bind:value={settings.delay}
            />
        </PropRow>
        <PropSwitch label="Show on click" bind:checked={settings.showOnClick} />
    </PropGroup>
    <PropGroup title="Content">
        <PropSwitch label="Shortcut" bind:checked={settings.shortcut} />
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
                Labels icon buttons and dense controls. One tooltip is shared across the page, so
                moving between triggers moves the open tooltip instead of opening a new one.
            </Typography.Text>
        </div>
        <DocsPager />
    </header>

    <!-- ─── Hero Example ──────────────────────────────────────────── -->
    <section id="hero" class="scroll-mt-20 flex flex-col gap-4">
        <ComponentPreview code={heroCode} props={heroProps} {changed}>
            <div class="p-10">
                <Hero
                    placement={settings.placement}
                    delay={settings.delay}
                    showOnClick={settings.showOnClick}
                    shortcut={settings.shortcut}
                />
            </div>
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
            Wrap a focusable element in
            <Typography.InlineCode>Tooltip.Trigger</Typography.InlineCode>
            so keyboard users can open it too. Set
            <Typography.InlineCode>placement</Typography.InlineCode>
            to
            <Typography.InlineCode>top</Typography.InlineCode>
            (the default),
            <Typography.InlineCode>right</Typography.InlineCode>,
            <Typography.InlineCode>bottom</Typography.InlineCode>, or
            <Typography.InlineCode>left</Typography.InlineCode>. It opens after 125 ms; change this
            with <Typography.InlineCode>delay</Typography.InlineCode>.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
        <Typography.Text variant="supporting">
            Content renders as plain text. Put a
            <Typography.InlineCode>Shortcut</Typography.InlineCode>
            after the label to show it as a keycap, as in the toolbar above.
        </Typography.Text>
    </section>

    <!-- ─── Examples ──────────────────────────────────────────────── -->
    <section id="examples" class="scroll-mt-20 flex flex-col gap-10">
        <div>
            <Typography.H2 class="docs-section-heading">Examples</Typography.H2>
        </div>

        <div id="top" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Top placement</Typography.H3>
            <Typography.Text variant="supporting">
                <Typography.InlineCode>top</Typography.InlineCode>
                is the default placement.
            </Typography.Text>
            <ComponentPreview code={TopSrc}>
                <Top />
            </ComponentPreview>
        </div>

        <div id="right" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Right placement</Typography.H3>
            <Typography.Text variant="supporting">
                <Typography.InlineCode>placement="right"</Typography.InlineCode>
                opens the tooltip beside the trigger.
            </Typography.Text>
            <ComponentPreview code={RightSrc}>
                <Right />
            </ComponentPreview>
        </div>

        <div id="bottom" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Bottom placement</Typography.H3>
            <Typography.Text variant="supporting">
                <Typography.InlineCode>placement="bottom"</Typography.InlineCode>
                opens the tooltip below the trigger.
            </Typography.Text>
            <ComponentPreview code={BottomSrc}>
                <Bottom />
            </ComponentPreview>
        </div>
    </section>
</div>
