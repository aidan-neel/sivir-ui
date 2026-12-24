<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { getComponentDocMeta } from '#lib/component-docs.js';
    import {
        ComponentPreview,
        DocsSection,
        DocsSubsection,
        InstallCommand,
        PropGroup,
        PropRow,
        PropSegmented
    } from '#lib/components/docs/index.js';
    import Hero from './examples/hero.svelte';
    import InlineLink from './examples/inline-link.svelte';
    import InlineLinkSrc from './examples/inline-link.svelte?raw';
    import Placement from './examples/placement.svelte';
    import PlacementSrc from './examples/placement.svelte?raw';
    import {
        changedHoverCardProps,
        type HoverCardAlign,
        type HoverCardCloseDelay,
        type HoverCardOpenDelay,
        type HoverCardSettings,
        type HoverCardSide,
        hoverCardCode,
        hoverCardDefaults
    } from './playground/playground';

    type Option<T extends string> = {
        value: T;
        label: string;
    };

    const meta = getComponentDocMeta('hover-card');

    const sideOptions: Option<HoverCardSide>[] = [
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
    const alignOptions: Option<HoverCardAlign>[] = [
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
    const openDelayOptions: Option<HoverCardOpenDelay>[] = [
        {
            value: '0',
            label: '0 ms'
        },
        {
            value: '200',
            label: '200 ms'
        },
        {
            value: '500',
            label: '500 ms'
        }
    ];
    const closeDelayOptions: Option<HoverCardCloseDelay>[] = [
        {
            value: '0',
            label: '0 ms'
        },
        {
            value: '150',
            label: '150 ms'
        },
        {
            value: '500',
            label: '500 ms'
        }
    ];

    let settings = $state<HoverCardSettings>({
        ...hoverCardDefaults
    });

    const heroCode = $derived(hoverCardCode(settings));
    const changed = $derived(changedHoverCardProps(settings));

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import * as HoverCard from '@sivir-ui/svelte/components/hover-card';
<\/script>

<HoverCard.Root>
    <HoverCard.Trigger href="/u/mara">@mara</HoverCard.Trigger>
    <HoverCard.Content>
        <HoverCard.Title>Mara Lindqvist</HoverCard.Title>
        <HoverCard.Description>Design engineer on the payments team.</HoverCard.Description>
    </HoverCard.Content>
</HoverCard.Root>`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
</script>

{#snippet hoverCardProps()}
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
    <PropGroup title="Timing">
        <PropRow label="Open delay">
            <PropSegmented
                label="Open delay"
                size="sm"
                options={openDelayOptions}
                bind:value={settings.openDelay}
            />
        </PropRow>
        <PropRow label="Close delay">
            <PropSegmented
                label="Close delay"
                size="sm"
                options={closeDelayOptions}
                bind:value={settings.closeDelay}
            />
        </PropRow>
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
                Opens 200 ms after the pointer or focus reaches the trigger and closes 150 ms after
                it leaves. Give the trigger an
                <Typography.InlineCode>href</Typography.InlineCode>
                to render it as a link.
            </Typography.Text>
        </header>

        <section id="hero" class="scroll-mt-20">
            <ComponentPreview code={heroCode} props={hoverCardProps} {changed}>
                <Hero {settings} />
            </ComponentPreview>
        </section>
    </div>

    <DocsSection id="installation" title="Installation">
        <InstallCommand slug={meta.slug} />
    </DocsSection>

    <DocsSection id="usage" title="Usage">
        <Typography.Text variant="supporting">
            Position the card with <Typography.InlineCode>side</Typography.InlineCode> (default
            <Typography.InlineCode>bottom</Typography.InlineCode>) and
            <Typography.InlineCode>align</Typography.InlineCode>
            (default
            <Typography.InlineCode>center</Typography.InlineCode>) on
            <Typography.InlineCode>HoverCard.Content</Typography.InlineCode>. Change the delays with
            <Typography.InlineCode>openDelay</Typography.InlineCode>
            and
            <Typography.InlineCode>closeDelay</Typography.InlineCode>
            on Root.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </DocsSection>

    <DocsSection id="examples" title="Examples">
        <DocsSubsection id="inline-link" title="Inline link">
            <Typography.Text variant="supporting">
                Preview a link's destination from inside running text.
            </Typography.Text>
            <ComponentPreview code={InlineLinkSrc}>
                <InlineLink />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="placement" title="Placement and timing">
            <Typography.Text variant="supporting">
                Open beside the trigger with no delay by setting
                <Typography.InlineCode>side</Typography.InlineCode>,
                <Typography.InlineCode>align</Typography.InlineCode>, and both delays to 0.
            </Typography.Text>
            <ComponentPreview code={PlacementSrc}>
                <Placement />
            </ComponentPreview>
        </DocsSubsection>
    </DocsSection>
</div>
