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

    import ActiveLink from './examples/active-link.svelte';
    import ActiveLinkSrc from './examples/active-link.svelte?raw';
    import Controlled from './examples/controlled.svelte';
    import ControlledSrc from './examples/controlled.svelte?raw';
    import Hero from './examples/hero.svelte';
    import Responsive from './examples/responsive.svelte';
    import ResponsiveSrc from './examples/responsive.svelte?raw';
    import Simple from './examples/simple.svelte';
    import SimpleSrc from './examples/simple.svelte?raw';
    import {
        changedNavigationMenuProps,
        type NavigationMenuCloseDelay,
        type NavigationMenuOpenDelay,
        type NavigationMenuSettings,
        navigationMenuCode,
        navigationMenuDefaults
    } from './playground/playground';

    type Option<T extends string> = {
        value: T;
        label: string;
    };

    const meta = getComponentDocMeta('navigation-menu');

    const openDelayOptions: Option<NavigationMenuOpenDelay>[] = [
        {
            value: '0',
            label: '0 ms'
        },
        {
            value: '150',
            label: '150 ms'
        },
        {
            value: '400',
            label: '400 ms'
        }
    ];
    const closeDelayOptions: Option<NavigationMenuCloseDelay>[] = [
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

    let settings = $state<NavigationMenuSettings>({
        ...navigationMenuDefaults
    });

    const heroCode = $derived(navigationMenuCode(settings));
    const changed = $derived(changedNavigationMenuProps(settings));

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import * as NavigationMenu from '@sivir-ui/svelte/components/navigation-menu';
<\/script>

<NavigationMenu.Root aria-label="Main">
    <NavigationMenu.List>
        <NavigationMenu.Item value="products">
            <NavigationMenu.Trigger>Products</NavigationMenu.Trigger>
            <NavigationMenu.Content class="grid w-120 grid-cols-2">
                <NavigationMenu.Link href="/analytics">
                    <NavigationMenu.LinkTitle>Analytics</NavigationMenu.LinkTitle>
                    <NavigationMenu.LinkDescription>
                        Dashboards and funnels for every release.
                    </NavigationMenu.LinkDescription>
                </NavigationMenu.Link>
            </NavigationMenu.Content>
        </NavigationMenu.Item>
        <NavigationMenu.Item>
            <NavigationMenu.Link href="/pricing">Pricing</NavigationMenu.Link>
        </NavigationMenu.Item>
    </NavigationMenu.List>
    <NavigationMenu.Viewport />
</NavigationMenu.Root>`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
</script>

{#snippet navigationMenuProps()}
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
    <PropGroup title="Links">
        <PropSwitch label="Active Pricing link" bind:checked={settings.activePricing} />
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
                A site header menu. Triggers open panels of links, and one viewport resizes and
                slides between them as the pointer moves across the row.
            </Typography.Text>
        </div>
        <DocsPager />
    </header>

    <section id="hero" class="scroll-mt-20 flex flex-col gap-4">
        <ComponentPreview code={heroCode} props={navigationMenuProps} {changed}>
            <Hero {settings} />
        </ComponentPreview>
    </section>

    <section id="installation" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Installation</Typography.H2>
        <InstallCommand command={meta.install.cli} />
    </section>

    <section id="usage" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Usage</Typography.H2>
        <Typography.Text variant="supporting">
            Each
            <Typography.InlineCode>NavigationMenu.Item</Typography.InlineCode>
            pairs a
            <Typography.InlineCode>NavigationMenu.Trigger</Typography.InlineCode>
            with a
            <Typography.InlineCode>NavigationMenu.Content</Typography.InlineCode>, or holds a single
            top-level
            <Typography.InlineCode>NavigationMenu.Link</Typography.InlineCode>. Content does not
            render where you write it; the open panel renders inside one
            <Typography.InlineCode>NavigationMenu.Viewport</Typography.InlineCode>
            placed after the list, which floats above the page and animates between the width
            classes you give each Content. Panels open after
            <Typography.InlineCode>openDelay</Typography.InlineCode>
            (150ms) and close after <Typography.InlineCode>closeDelay</Typography.InlineCode>
            (200ms); clicking a trigger pins its panel open.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </section>

    <!-- ─── Examples ──────────────────────────────────────────────── -->
    <section id="examples" class="scroll-mt-20 flex flex-col gap-10">
        <div>
            <Typography.H2 class="docs-section-heading">Examples</Typography.H2>
        </div>

        <div id="simple" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Simple links</Typography.H3>
            <Typography.Text variant="supporting">
                Plain-text links render as single rows that share one traveling highlight.
            </Typography.Text>
            <ComponentPreview code={SimpleSrc}>
                <Simple />
            </ComponentPreview>
        </div>

        <div id="active-link" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Active link</Typography.H3>
            <Typography.Text variant="supporting">
                Pass <Typography.InlineCode>active</Typography.InlineCode> to mark the current page
                with <Typography.InlineCode>aria-current="page"</Typography.InlineCode>.
            </Typography.Text>
            <ComponentPreview code={ActiveLinkSrc}>
                <ActiveLink />
            </ComponentPreview>
        </div>

        <div id="controlled" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Controlled</Typography.H3>
            <Typography.Text variant="supporting">
                Bind <Typography.InlineCode>value</Typography.InlineCode> to read or set the open
                item; it is an empty string when the menu is closed.
            </Typography.Text>
            <ComponentPreview code={ControlledSrc}>
                <Controlled />
            </ComponentPreview>
        </div>

        <div id="responsive" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Small screens</Typography.H3>
            <Typography.Text variant="supporting">
                Hide the menu below <Typography.InlineCode>md</Typography.InlineCode> and offer the
                same links in a <Typography.InlineCode>FullscreenNav</Typography.InlineCode>.
            </Typography.Text>
            <ComponentPreview code={ResponsiveSrc}>
                <Responsive />
            </ComponentPreview>
        </div>
    </section>
</div>
