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
    import Capped from './examples/capped.svelte';
    import CappedSrc from './examples/capped.svelte?raw';
    import Hero from './examples/hero.svelte';
    import {
        changedShowMoreProps,
        type ShowMoreLines,
        type ShowMoreMaxHeight,
        type ShowMoreSettings,
        showMoreCode,
        showMoreDefaults
    } from './playground/playground';

    const meta = getComponentDocMeta('show-more');

    const lineOptions: {
        value: ShowMoreLines;
        label: string;
    }[] = [
        {
            value: '1',
            label: '1'
        },
        {
            value: '2',
            label: '2'
        },
        {
            value: '3',
            label: '3'
        },
        {
            value: '4',
            label: '4'
        }
    ];

    const maxHeightOptions: {
        value: ShowMoreMaxHeight;
        label: string;
    }[] = [
        {
            value: '96',
            label: '96'
        },
        {
            value: '160',
            label: '160'
        },
        {
            value: '320',
            label: '320'
        }
    ];

    let settings = $state<ShowMoreSettings>({
        ...showMoreDefaults
    });

    const heroCode = $derived(showMoreCode(settings));
    const changed = $derived(changedShowMoreProps(settings));
    const morphKey = $derived(
        `${settings.lines}-${settings.maxHeight}-${settings.defaultExpanded}`
    );

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import { ShowMore } from '@sivir-ui/svelte/components/show-more';

    let expanded = $state(false);
<\/script>

<ShowMore bind:expanded lines={3} label="Release notes">
    <p>
        Version 2.4 adds offline drafts, faster search across archived threads, and a fix for
        attachments failing to upload on slow connections.
    </p>
</ShowMore>`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
</script>

{#snippet heroProps()}
    <PropGroup title="Layout">
        <PropRow label="Lines">
            <PropSegmented
                label="Lines"
                size="sm"
                options={lineOptions}
                bind:value={settings.lines}
            />
        </PropRow>
        <PropRow label="Max height">
            <PropSegmented
                label="Max height"
                size="sm"
                options={maxHeightOptions}
                bind:value={settings.maxHeight}
            />
        </PropRow>
    </PropGroup>
    <PropGroup title="State">
        <PropSwitch label="Expanded by default" bind:checked={settings.defaultExpanded} />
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
                Clamps content to a set number of lines and expands it in place. The toggle renders
                only when the content is taller than the clamp.
            </Typography.Text>
        </div>
        <DocsPager />
    </header>

    <section id="hero" class="scroll-mt-20 flex flex-col gap-4">
        <ComponentPreview code={heroCode} props={heroProps} {changed}>
            <PreviewMorph key={morphKey}>
                <div class="w-full max-w-md">
                    <Hero
                        lines={Number(settings.lines)}
                        maxHeight={Number(settings.maxHeight)}
                        defaultExpanded={settings.defaultExpanded}
                    />
                </div>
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
            <Typography.InlineCode>lines</Typography.InlineCode>
            sets the collapsed height and defaults to 3. Expanded content taller than
            <Typography.InlineCode>maxHeight</Typography.InlineCode>
            (320px by default) scrolls, and
            <Typography.InlineCode>label</Typography.InlineCode>
            names that scroll region. Bind
            <Typography.InlineCode>expanded</Typography.InlineCode>
            when another control needs to coordinate the state.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </section>

    <section id="examples" class="scroll-mt-20 flex flex-col gap-10">
        <div>
            <Typography.H2 class="docs-section-heading">Examples</Typography.H2>
        </div>

        <div id="capped" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Capped content</Typography.H3>
            <Typography.Text variant="supporting">
                When expanded content exceeds
                <Typography.InlineCode>maxHeight</Typography.InlineCode>, it becomes a
                keyboard-focusable scroll region.
            </Typography.Text>
            <ComponentPreview code={CappedSrc}>
                <Capped />
            </ComponentPreview>
        </div>
    </section>
</div>
