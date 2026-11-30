<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { getComponentDocMeta } from '#lib/component-docs.js';
    import DocsPager from '#lib/components/docs/docs-pager.svelte';
    import {
        ComponentPreview,
        InstallCommand,
        PropGroup,
        PropRow,
        PropSegmented,
        PropSwitch
    } from '#lib/components/docs/index.js';
    import Hero from './examples/hero.svelte';
    import Placements from './examples/placements.svelte';
    import PlacementsSrc from './examples/placements.svelte?raw';
    import {
        changedPopoverProps,
        type PopoverAlign,
        type PopoverSettings,
        type PopoverSide,
        popoverCode,
        popoverDefaults,
        popoverPlacement
    } from './playground/playground';

    const meta = getComponentDocMeta('popover');

    const sideOptions: {
        value: PopoverSide;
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

    const alignOptions: {
        value: PopoverAlign;
        label: string;
    }[] = [
        {
            value: 'start',
            label: 'Start'
        },
        {
            value: 'center',
            label: 'Center'
        },
        {
            value: 'end',
            label: 'End'
        }
    ];

    let settings = $state<PopoverSettings>({
        ...popoverDefaults
    });

    const heroCode = $derived(popoverCode(settings));
    const changed = $derived(changedPopoverProps(settings));

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import * as Popover from '@sivir-ui/svelte/components/popover';
    import { Textarea } from '@sivir-ui/svelte/components/textarea';
<\/script>

<Popover.Root>
    <Popover.Trigger>Feedback</Popover.Trigger>
    <Popover.Content class="w-80">
        <Popover.Title>Send feedback</Popover.Title>
        <Textarea placeholder="What’s working, and what isn’t?" />
    </Popover.Content>
</Popover.Root>`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
</script>

{#snippet heroProps()}
    <PropGroup title="Placement">
        <PropRow label="Side">
            <PropSegmented
                label="Side"
                size="sm"
                options={sideOptions}
                bind:value={settings.side}
            />
        </PropRow>
        <PropRow label="Align">
            <PropSegmented
                label="Align"
                size="sm"
                options={alignOptions}
                bind:value={settings.align}
            />
        </PropRow>
    </PropGroup>
    <PropGroup title="Behavior">
        <PropSwitch label="Open on hover" bind:checked={settings.hoverable} />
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
                Opens a panel next to its trigger. Set
                <Typography.InlineCode>placement</Typography.InlineCode>
                to any side and alignment; the panel flips to the opposite side when it would
                overflow the viewport.
            </Typography.Text>
        </div>
        <DocsPager />
    </header>

    <!-- ─── Hero Example ──────────────────────────────────────────── -->
    <section id="hero" class="scroll-mt-20 flex flex-col gap-4">
        <ComponentPreview code={heroCode} props={heroProps} {changed}>
            <Hero placement={popoverPlacement(settings)} hoverable={settings.hoverable} />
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
            <Typography.InlineCode>Popover.Content</Typography.InlineCode>
            has
            <Typography.InlineCode>role="dialog"</Typography.InlineCode>
            and takes its accessible name from
            <Typography.InlineCode>Popover.Title</Typography.InlineCode>, so include one or pass
            <Typography.InlineCode>aria-label</Typography.InlineCode>. Content caps its height to
            the space left in the viewport and scrolls when it overflows. While it is open the rest
            of the page is inert unless <Typography.InlineCode>hoverable</Typography.InlineCode> is
            set; pass <Typography.InlineCode>{'inert={false}'}</Typography.InlineCode> only when the
            page must stay interactive.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </section>

    <!-- ─── Examples ──────────────────────────────────────────────── -->
    <section id="examples" class="scroll-mt-20 flex flex-col gap-10">
        <div>
            <Typography.H2 class="docs-section-heading">Examples</Typography.H2>
        </div>

        <div id="placements" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Placement variants</Typography.H3>
            <Typography.Text variant="supporting">
                Anchor the content to any side of its trigger with
                <Typography.InlineCode>placement</Typography.InlineCode>.
            </Typography.Text>
            <ComponentPreview code={PlacementsSrc}>
                <Placements />
            </ComponentPreview>
        </div>
    </section>
</div>
