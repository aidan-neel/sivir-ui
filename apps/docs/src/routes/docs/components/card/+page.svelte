<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { getComponentDocMeta } from '#lib/component-docs.js';
    import DocsPager from '#lib/components/docs/docs-pager.svelte';
    import {
        ComponentPreview,
        InstallCommand,
        PreviewOptions,
        PropGroup,
        PropSwitch
    } from '#lib/components/docs/index.js';
    import ContentOnly from './examples/content-only.svelte';
    import ContentOnlySrc from './examples/content-only.svelte?raw';
    import Full from './examples/full.svelte';
    import FullSrc from './examples/full.svelte?raw';
    import HeaderFooter from './examples/header-footer.svelte';
    import HeaderFooterSrc from './examples/header-footer.svelte?raw';
    import Hero from './examples/hero.svelte';
    import Inset from './examples/inset.svelte';
    import InsetSrc from './examples/inset.svelte?raw';
    import Panel from './examples/panel.svelte';
    import PanelSrc from './examples/panel.svelte?raw';

    import {
        type CardSettings,
        cardCode,
        cardDefaults,
        cardVariants,
        changedCardProps
    } from './playground/playground';

    const meta = getComponentDocMeta('card');

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Card from '@sivir-ui/svelte/components/card';
<\/script>

<Card.Root>
    <Card.Header>
        <Card.Title>Delete project?</Card.Title>
        <Card.Description>This removes all deployments and logs.</Card.Description>
    </Card.Header>
    <Card.Footer>
        <Button variant="outline">Cancel</Button>
        <Button variant="destructive">Delete</Button>
    </Card.Footer>
</Card.Root>`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.

    let settings = $state<CardSettings>({
        ...cardDefaults
    });

    const heroCode = $derived(cardCode(settings));
    const changed = $derived(changedCardProps(settings));
</script>

{#snippet heroControls()}
    <PreviewOptions label="Variant" options={cardVariants} bind:value={settings.variant} />
{/snippet}

{#snippet heroProps()}
    <PropGroup title="Parts">
        <PropSwitch label="Header" bind:checked={settings.header} />
        <PropSwitch label="Content" bind:checked={settings.content} />
        <PropSwitch label="Footer" bind:checked={settings.footer} />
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
                A bordered surface built from Header, Title, Description, Content, and Footer. The
                panel and inset variants add a frame around it; inset also moves the footer into a
                bar below it.
            </Typography.Text>
        </div>
        <DocsPager />
    </header>

    <!-- ─── Hero Example ──────────────────────────────────────────── -->
    <section id="hero" class="scroll-mt-20 flex flex-col gap-4">
        <ComponentPreview code={heroCode} controls={heroControls} props={heroProps} {changed}>
            <Hero
                variant={settings.variant}
                header={settings.header}
                content={settings.content}
                footer={settings.footer}
            />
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
            Card.Root takes a variant of default (a bordered surface), panel, or inset. Every other
            part is optional.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </section>

    <!-- ─── Examples ──────────────────────────────────────────────── -->
    <section id="examples" class="scroll-mt-20 flex flex-col gap-10">
        <Typography.H2 class="docs-section-heading">Examples</Typography.H2>

        <div id="full" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Full composition</Typography.H3>
            <Typography.Text variant="supporting">
                Header, Content, and Footer together on the default bordered surface.
            </Typography.Text>
            <ComponentPreview code={FullSrc}>
                <Full />
            </ComponentPreview>
        </div>

        <div id="content-only" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Content only</Typography.H3>
            <Typography.Text variant="supporting">
                Every part except Root is optional; Content alone makes a simple panel.
            </Typography.Text>
            <ComponentPreview code={ContentOnlySrc}>
                <ContentOnly />
            </ComponentPreview>
        </div>

        <div id="header-footer" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Header and footer</Typography.H3>
            <Typography.Text variant="supporting">
                Skip Content for short confirmations with a title and actions.
            </Typography.Text>
            <ComponentPreview code={HeaderFooterSrc}>
                <HeaderFooter />
            </ComponentPreview>
        </div>

        <div id="panel" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Panel frame</Typography.H3>
            <Typography.Text variant="supporting">
                <Typography.InlineCode>variant="panel"</Typography.InlineCode>
                sets the content on a surface inside an outer frame.
            </Typography.Text>
            <ComponentPreview code={PanelSrc}>
                <Panel />
            </ComponentPreview>
        </div>

        <div id="inset" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Inset frame</Typography.H3>
            <Typography.Text variant="supporting">
                <Typography.InlineCode>variant="inset"</Typography.InlineCode>
                places the content on an inset surface; Footer sits on the frame below it.
            </Typography.Text>
            <ComponentPreview code={InsetSrc}>
                <Inset />
            </ComponentPreview>
        </div>
    </section>
</div>
