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
        PropRow,
        PropSegmented,
        PropSwitch
    } from '#lib/components/docs/index.js';
    import BasicMenu from './examples/basic-menu.svelte';
    import BasicMenuSrc from './examples/basic-menu.svelte?raw';
    import Configuration from './examples/configuration.svelte';
    import ConfigurationSrc from './examples/configuration.svelte?raw';
    import DynamicWidth from './examples/dynamic-width.svelte';
    import DynamicWidthSrc from './examples/dynamic-width.svelte?raw';
    import Hero from './examples/hero.svelte';
    import PlacementExample from './examples/placement.svelte';
    import PlacementSrc from './examples/placement.svelte?raw';
    import RowActions from './examples/row-actions.svelte';
    import RowActionsSrc from './examples/row-actions.svelte?raw';
    import ShareMenu from './examples/share-menu.svelte';
    import ShareMenuSrc from './examples/share-menu.svelte?raw';
    import SortMenu from './examples/sort-menu.svelte';
    import SortMenuSrc from './examples/sort-menu.svelte?raw';
    import UserMenu from './examples/user-menu.svelte';
    import UserMenuSrc from './examples/user-menu.svelte?raw';
    import {
        changedDropdownMenuProps,
        type DropdownMenuAlign,
        type DropdownMenuSettings,
        type DropdownMenuSide,
        type DropdownMenuTriggerSize,
        type DropdownMenuTriggerVariant,
        dropdownMenuCode,
        dropdownMenuDefaults,
        dropdownMenuPlacement
    } from './playground/playground';

    type Option<T extends string> = {
        value: T;
        label: string;
    };

    const meta = getComponentDocMeta('dropdown-menu');

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import * as DropdownMenu from '@sivir-ui/svelte/components/dropdown-menu';
    import { Shortcut } from '@sivir-ui/svelte/components/shortcut';

    let showArchived = $state(false);
<\/script>

<DropdownMenu.Root>
    <DropdownMenu.Trigger>View</DropdownMenu.Trigger>
    <DropdownMenu.Content>
        <DropdownMenu.Item callback={() => navigator.clipboard.writeText(location.href)}>
            Copy link
            <Shortcut shortcut="shift+cmd+C" />
        </DropdownMenu.Item>
        <DropdownMenu.CheckboxItem bind:checked={showArchived}>
            Show archived
        </DropdownMenu.CheckboxItem>
    </DropdownMenu.Content>
</DropdownMenu.Root>`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.

    const variantOptions: Option<DropdownMenuTriggerVariant>[] = [
        {
            value: 'outline',
            label: 'Outline'
        },
        {
            value: 'secondary',
            label: 'Secondary'
        },
        {
            value: 'ghost',
            label: 'Ghost'
        }
    ];

    const sizeOptions: Option<DropdownMenuTriggerSize>[] = [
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

    const sideOptions: Option<DropdownMenuSide>[] = [
        {
            value: 'bottom',
            label: 'Bottom'
        },
        {
            value: 'top',
            label: 'Top'
        }
    ];

    const alignOptions: Option<DropdownMenuAlign>[] = [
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

    let settings = $state<DropdownMenuSettings>({
        ...dropdownMenuDefaults
    });

    const heroCode = $derived(dropdownMenuCode(settings));
    const changed = $derived(changedDropdownMenuProps(settings));
    const morphKey = $derived(`${settings.variant}-${settings.size}`);
</script>

{#snippet heroControls()}
    <PreviewOptions label="Variant" options={variantOptions} bind:value={settings.variant} />
{/snippet}

{#snippet heroProps()}
    <PropGroup title="Trigger">
        <PropRow label="Size">
            <PropSegmented label="Size" options={sizeOptions} bind:value={settings.size} />
        </PropRow>
        <PropSwitch label="Disabled" bind:checked={settings.disabled} />
    </PropGroup>
    <PropGroup title="Placement">
        <PropRow label="Side">
            <PropSegmented label="Side" options={sideOptions} bind:value={settings.side} />
        </PropRow>
        <PropRow label="Align">
            <PropSegmented label="Align" options={alignOptions} bind:value={settings.align} />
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
                Opens below the trigger, or wherever
                <Typography.InlineCode>placement</Typography.InlineCode>
                says, and closes when you pick an item. Escape closes the deepest open submenu
                first.
            </Typography.Text>
        </header>

        <section id="hero" class="scroll-mt-20">
            <ComponentPreview code={heroCode} controls={heroControls} props={heroProps} {changed}>
                <PreviewMorph key={morphKey}>
                    <Hero
                        variant={settings.variant}
                        size={settings.size}
                        disabled={settings.disabled}
                        placement={dropdownMenuPlacement(settings)}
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
            Run an action with <Typography.InlineCode>callback</Typography.InlineCode> or
            <Typography.InlineCode>onclick</Typography.InlineCode>
            on
            <Typography.InlineCode>DropdownMenu.Item</Typography.InlineCode>. Bind
            <Typography.InlineCode>checked</Typography.InlineCode>
            on
            <Typography.InlineCode>CheckboxItem</Typography.InlineCode>
            and
            <Typography.InlineCode>value</Typography.InlineCode>
            on
            <Typography.InlineCode>RadioGroup</Typography.InlineCode>
            to read the selection; both item types draw their checkmark at the trailing edge.
            Content caps its height and scrolls longer menus; add a
            <Typography.InlineCode>max-h-*</Typography.InlineCode>
            class to change the cap.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </DocsSection>

    <DocsSection id="examples" title="Examples">
        <DocsSubsection id="basic-menu" title="Basic menu">
            <Typography.Text variant="supporting">
                A trigger and a list of items is all a menu needs.
            </Typography.Text>
            <ComponentPreview code={BasicMenuSrc}>
                <BasicMenu />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="user-menu" title="Grouped items">
            <Typography.Text variant="supporting"> Start each group with a Label. </Typography.Text>
            <ComponentPreview code={UserMenuSrc}>
                <UserMenu />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="row-actions" title="Row actions">
            <Typography.Text variant="supporting">
                An icon trigger with <Typography.InlineCode>aria-label</Typography.InlineCode> fits
                table rows; Shortcut hints sit at the item's end.
            </Typography.Text>
            <ComponentPreview code={RowActionsSrc}>
                <RowActions />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="share-menu" title="Share menu">
            <Typography.Text variant="supporting">
                Labels split workspace and public actions in one menu.
            </Typography.Text>
            <ComponentPreview code={ShareMenuSrc}>
                <ShareMenu />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="sort-menu" title="Sort menu">
            <Typography.Text variant="supporting">
                Bind <Typography.InlineCode>value</Typography.InlineCode> on RadioGroup; the
                selected RadioItem shows a trailing checkmark.
            </Typography.Text>
            <ComponentPreview code={SortMenuSrc}>
                <SortMenu />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="configuration-menu" title="Configuration submenu">
            <Typography.Text variant="supporting">
                Each SubTrigger opens its SubContent on hover.
            </Typography.Text>
            <ComponentPreview code={ConfigurationSrc}>
                <Configuration />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="placement" title="Placement">
            <Typography.Text variant="supporting">
                Set <Typography.InlineCode>placement="top-start"</Typography.InlineCode> on Root for
                a trigger near the bottom of the screen. The menu flips to the other side when it
                runs out of room.
            </Typography.Text>
            <ComponentPreview code={PlacementSrc}>
                <PlacementExample />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="dynamic-width" title="Dynamic width">
            <Typography.Text variant="supporting">
                Set <Typography.InlineCode>dynamic</Typography.InlineCode> on Content or SubContent
                to size the panel to its widest item plus 16px.
            </Typography.Text>
            <ComponentPreview code={DynamicWidthSrc}>
                <DynamicWidth />
            </ComponentPreview>
        </DocsSubsection>
    </DocsSection>
</div>
