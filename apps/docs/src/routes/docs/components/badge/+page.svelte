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
        PropSwitch
    } from '#lib/components/docs/index.js';

    import Hero from './examples/hero.svelte';
    import WithDot from './examples/with-dot.svelte';
    import WithDotSrc from './examples/with-dot.svelte?raw';
    import WithHref from './examples/with-href.svelte';
    import WithHrefSrc from './examples/with-href.svelte?raw';
    import WithIcon from './examples/with-icon.svelte';
    import WithIconSrc from './examples/with-icon.svelte?raw';
    import {
        type BadgeSettings,
        badgeCode,
        badgeDefaults,
        badgeText,
        badgeVariants,
        changedBadgeProps
    } from './playground/playground';

    const meta = getComponentDocMeta('badge');

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import { Badge } from '@sivir-ui/svelte/components/badge';
<\/script>

<Badge>New</Badge>
<Badge variant="outline" dot>Draft</Badge>
<Badge variant="success">Active</Badge>
<Badge variant="error">Failed</Badge>`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.

    let settings = $state<BadgeSettings>({
        ...badgeDefaults
    });

    const heroCode = $derived(badgeCode(settings));
    const changed = $derived(changedBadgeProps(settings));
    const morphKey = $derived(
        [settings.variant, settings.dot, settings.withIcon, settings.asLink].join('-')
    );
</script>

{#snippet heroControls()}
    <PreviewOptions label="Variant" options={badgeVariants} bind:value={settings.variant} />
{/snippet}

{#snippet heroProps()}
    <PropGroup title="Content">
        <PropSwitch label="Dot" bind:checked={settings.dot} />
        <PropSwitch label="Icon" bind:checked={settings.withIcon} />
    </PropGroup>
    <PropGroup title="Behavior">
        <PropSwitch label="Link" bind:checked={settings.asLink} />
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
                Pick one of nine variants. Set href to render an anchor instead of a div, dot to add
                a small marker before the text, or icon to add a leading icon.
            </Typography.Text>
        </header>

        <section id="hero" class="scroll-mt-20">
            <ComponentPreview code={heroCode} controls={heroControls} props={heroProps} {changed}>
                <PreviewMorph key={morphKey}>
                    <Hero
                        variant={settings.variant}
                        label={badgeText(settings.variant)}
                        dot={settings.dot}
                        withIcon={settings.withIcon}
                        asLink={settings.asLink}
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
            variant defaults to secondary. icon takes a component such as a Lucide icon, sized by
            iconSize (13 by default).
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </DocsSection>

    <DocsSection id="examples" title="Examples">
        <DocsSubsection id="with-dot" title="With dot">
            <Typography.Text variant="supporting">
                Set <Typography.InlineCode>dot</Typography.InlineCode> to add a small status marker
                before the text.
            </Typography.Text>
            <ComponentPreview code={WithDotSrc}>
                <div class="w-full max-w-md">
                    <WithDot />
                </div>
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="with-icon" title="With icon">
            <Typography.Text variant="supporting">
                Pass a component such as a Lucide icon to
                <Typography.InlineCode>icon</Typography.InlineCode>
                for a leading glyph.
            </Typography.Text>
            <ComponentPreview code={WithIconSrc}>
                <div class="w-full max-w-md">
                    <WithIcon />
                </div>
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="with-href" title="As link">
            <Typography.Text variant="supporting">
                Set <Typography.InlineCode>href</Typography.InlineCode> to render the badge as an
                anchor.
            </Typography.Text>
            <ComponentPreview code={WithHrefSrc}>
                <div class="w-full max-w-md">
                    <WithHref />
                </div>
            </ComponentPreview>
        </DocsSubsection>
    </DocsSection>
</div>
