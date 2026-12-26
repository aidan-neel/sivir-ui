<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { getComponentDocMeta } from '#lib/component-docs.js';
    import {
        ComponentPreview,
        DocsSection,
        DocsSubsection,
        InstallCommand,
        PreviewOptions,
        PropGroup,
        PropRow,
        PropSegmented
    } from '#lib/components/docs/index.js';
    import BadgesActions from './examples/badges-actions.svelte';
    import BadgesActionsSrc from './examples/badges-actions.svelte?raw';
    import CollapsibleGroups from './examples/collapsible-groups.svelte';
    import CollapsibleGroupsSrc from './examples/collapsible-groups.svelte?raw';
    import Default from './examples/default.svelte';
    import DefaultSrc from './examples/default.svelte?raw';
    import Hero from './examples/hero.svelte';
    import HeroSrc from './examples/hero.svelte?raw';
    import IconRail from './examples/icon-rail.svelte';
    import IconRailSrc from './examples/icon-rail.svelte?raw';
    import Nested from './examples/nested.svelte';
    import NestedSrc from './examples/nested.svelte?raw';
    import RightSide from './examples/right-side.svelte';
    import RightSideSrc from './examples/right-side.svelte?raw';
    import {
        changedSidebarProps,
        type SidebarCollapsible,
        type SidebarSettings,
        type SidebarSide,
        type SidebarVariant,
        sidebarCode,
        sidebarDefaults
    } from './playground/playground';

    const meta = getComponentDocMeta('sidebar');

    const variantOptions: {
        value: SidebarVariant;
        label: string;
    }[] = [
        {
            value: 'sidebar',
            label: 'Sidebar'
        },
        {
            value: 'inset',
            label: 'Inset'
        }
    ];

    const collapsibleOptions: {
        value: SidebarCollapsible;
        label: string;
    }[] = [
        {
            value: 'offcanvas',
            label: 'Offcanvas'
        },
        {
            value: 'icon',
            label: 'Icon'
        },
        {
            value: 'none',
            label: 'None'
        }
    ];

    const sideOptions: {
        value: SidebarSide;
        label: string;
    }[] = [
        {
            value: 'left',
            label: 'Left'
        },
        {
            value: 'right',
            label: 'Right'
        }
    ];

    let settings = $state<SidebarSettings>({
        ...sidebarDefaults
    });

    const heroCode = $derived(sidebarCode(HeroSrc, settings));
    const changed = $derived(changedSidebarProps(settings));

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import Inbox from '@lucide/svelte/icons/inbox';
    import * as Sidebar from '@sivir-ui/svelte/components/sidebar';

    let open = $state(true);
<\/script>

<Sidebar.Root bind:open variant="inset" collapsible="icon" class="h-svh">
    <Sidebar.Panel>
        <Sidebar.Header><!-- workspace switcher --></Sidebar.Header>
        <Sidebar.Content>
            <Sidebar.Group collapsible>
                <Sidebar.GroupLabel>Private</Sidebar.GroupLabel>
                <Sidebar.GroupContent>
                    <Sidebar.Menu>
                        <Sidebar.Item>
                            <Sidebar.ItemButton href="/inbox" active tooltip="Inbox">
                                <Inbox />
                                <Sidebar.ItemLabel>Inbox</Sidebar.ItemLabel>
                            </Sidebar.ItemButton>
                            <Sidebar.ItemBadge>3</Sidebar.ItemBadge>
                        </Sidebar.Item>
                    </Sidebar.Menu>
                </Sidebar.GroupContent>
            </Sidebar.Group>
        </Sidebar.Content>
        <Sidebar.Footer><!-- settings --></Sidebar.Footer>
    </Sidebar.Panel>
    <Sidebar.Inset>
        <header><Sidebar.Trigger /></header>
        <!-- page content -->
    </Sidebar.Inset>
</Sidebar.Root>`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
</script>

{#snippet heroControls()}
    <PreviewOptions label="Variant" options={variantOptions} bind:value={settings.variant} />
{/snippet}

{#snippet heroProps()}
    <PropGroup title="Layout">
        <PropRow label="Collapsible">
            <PropSegmented
                label="Collapsible"
                size="sm"
                options={collapsibleOptions}
                bind:value={settings.collapsible}
            />
        </PropRow>
        <PropRow label="Side">
            <PropSegmented
                label="Side"
                size="sm"
                options={sideOptions}
                bind:value={settings.side}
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
                An app-shell navigation column. It collapses out of view or down to an icon rail on
                desktop, and becomes a drawer on small screens.
            </Typography.Text>
        </header>

        <section id="hero" class="scroll-mt-20">
            <ComponentPreview
                code={heroCode}
                controls={heroControls}
                props={heroProps}
                {changed}
                fill
            >
                <Hero
                    variant={settings.variant}
                    collapsible={settings.collapsible}
                    side={settings.side}
                />
            </ComponentPreview>
        </section>
    </div>

    <DocsSection id="installation" title="Installation">
        <InstallCommand slug={meta.slug} />
    </DocsSection>

    <DocsSection id="usage" title="Usage">
        <Typography.Text variant="supporting">
            <Typography.InlineCode>Sidebar.Root</Typography.InlineCode>
            lays out
            <Typography.InlineCode>Sidebar.Panel</Typography.InlineCode>
            and
            <Typography.InlineCode>Sidebar.Inset</Typography.InlineCode>
            in a row. It does not set its own height, so give it one, such as
            <Typography.InlineCode>h-svh</Typography.InlineCode>
            for a full-page shell. Bind
            <Typography.InlineCode>open</Typography.InlineCode>
            to keep or persist the desktop state, and
            <Typography.InlineCode>openMobile</Typography.InlineCode>
            for the drawer.
        </Typography.Text>
        <Typography.Text variant="supporting">
            Set <Typography.InlineCode>variant="inset"</Typography.InlineCode> to raise the main
            area onto its own rounded surface. Set
            <Typography.InlineCode>collapsible</Typography.InlineCode>
            to
            <Typography.InlineCode>offcanvas</Typography.InlineCode>
            (the default) to slide the panel out of view,
            <Typography.InlineCode>icon</Typography.InlineCode>
            to shrink it to an icon rail, or
            <Typography.InlineCode>none</Typography.InlineCode>
            to keep it open. Below 768px the panel always becomes a drawer that
            <Typography.InlineCode>Sidebar.Trigger</Typography.InlineCode>
            opens, and following a link inside it closes it.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </DocsSection>

    <DocsSection id="examples" title="Examples">
        <DocsSubsection id="default" title="Default">
            <Typography.Text variant="supporting">
                The default variant separates the panel from the page with a border. The trigger
                slides the panel out of view. Hover and keyboard focus share one highlight that
                travels between rows across groups, the same one menus use.
            </Typography.Text>
            <ComponentPreview code={DefaultSrc} fill>
                <Default />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="icon-rail" title="Icon rail">
            <Typography.Text variant="supporting">
                With <Typography.InlineCode>collapsible="icon"</Typography.InlineCode>, the
                collapsed panel keeps its icons. Labels stay available to screen readers, and the
                <Typography.InlineCode>tooltip</Typography.InlineCode>
                on each
                <Typography.InlineCode>Sidebar.ItemButton</Typography.InlineCode>
                shows them on hover. Group labels, badges, actions, and sub-menus hide, and
                collapsible groups stay open.
            </Typography.Text>
            <ComponentPreview code={IconRailSrc} fill>
                <IconRail />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="collapsible-groups" title="Collapsible groups">
            <Typography.Text variant="supporting">
                Add <Typography.InlineCode>collapsible</Typography.InlineCode> to
                <Typography.InlineCode>Sidebar.Group</Typography.InlineCode>
                to turn its label into a toggle. Bind
                <Typography.InlineCode>open</Typography.InlineCode>
                to control it.
            </Typography.Text>
            <ComponentPreview code={CollapsibleGroupsSrc} fill>
                <CollapsibleGroups />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="badges-actions" title="Badges and actions">
            <Typography.Text variant="supporting">
                <Typography.InlineCode>Sidebar.ItemBadge</Typography.InlineCode>
                shows a trailing count.
                <Typography.InlineCode>Sidebar.ItemAction</Typography.InlineCode>
                appears on hover or focus and takes the badge's place. It needs an
                <Typography.InlineCode>aria-label</Typography.InlineCode>. On touch screens it is
                always visible.
            </Typography.Text>
            <ComponentPreview code={BadgesActionsSrc} fill>
                <BadgesActions />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="nested" title="Nested items">
            <Typography.Text variant="supporting">
                Place a <Typography.InlineCode>Sidebar.Menu</Typography.InlineCode> inside a
                <Typography.InlineCode>Sidebar.Item</Typography.InlineCode>
                to indent it under that item. Pass
                <Typography.InlineCode>href</Typography.InlineCode>
                to render a link, and
                <Typography.InlineCode>active</Typography.InlineCode>
                to mark the current page.
            </Typography.Text>
            <ComponentPreview code={NestedSrc} fill>
                <Nested />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="right-side" title="Right side">
            <Typography.Text variant="supporting">
                Set <Typography.InlineCode>side="right"</Typography.InlineCode> on
                <Typography.InlineCode>Sidebar.Panel</Typography.InlineCode>. The panel moves to the
                end of the row in either source order, and the drawer slides in from the right.
            </Typography.Text>
            <ComponentPreview code={RightSideSrc} fill>
                <RightSide />
            </ComponentPreview>
        </DocsSubsection>
    </DocsSection>
</div>
