<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { getComponentDocMeta } from '#lib/component-docs.js';
    import DocsPager from '#lib/components/docs/docs-pager.svelte';
    import {
        ComponentPreview,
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
        type DropdownMenuSettings,
        type DropdownMenuTriggerSize,
        type DropdownMenuTriggerVariant,
        dropdownMenuCode,
        dropdownMenuDefaults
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
                Opens below the trigger, aligned to its start edge, and closes when you pick an
                item. Escape closes the deepest open submenu first.
            </Typography.Text>
        </div>
        <DocsPager />
    </header>

    <!-- ─── Hero Example ──────────────────────────────────────────── -->
    <section id="hero" class="scroll-mt-20 flex flex-col gap-4">
        <ComponentPreview code={heroCode} controls={heroControls} props={heroProps} {changed}>
            <PreviewMorph key={morphKey}>
                <Hero
                    variant={settings.variant}
                    size={settings.size}
                    disabled={settings.disabled}
                />
            </PreviewMorph>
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
    </section>

    <!-- ─── Examples ──────────────────────────────────────────────── -->
    <section id="examples" class="scroll-mt-20 flex flex-col gap-10">
        <Typography.H2 class="docs-section-heading">Examples</Typography.H2>

        <div id="basic-menu" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Basic menu</Typography.H3>
            <Typography.Text variant="supporting">
                A trigger and a list of items is all a menu needs.
            </Typography.Text>
            <ComponentPreview code={BasicMenuSrc}>
                <BasicMenu />
            </ComponentPreview>
        </div>

        <div id="user-menu" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Grouped items</Typography.H3>
            <Typography.Text variant="supporting"> Start each group with a Label. </Typography.Text>
            <ComponentPreview code={UserMenuSrc}>
                <UserMenu />
            </ComponentPreview>
        </div>

        <div id="row-actions" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Row actions</Typography.H3>
            <Typography.Text variant="supporting">
                An icon trigger with <Typography.InlineCode>aria-label</Typography.InlineCode> fits
                table rows; Shortcut hints sit at the item's end.
            </Typography.Text>
            <ComponentPreview code={RowActionsSrc}>
                <RowActions />
            </ComponentPreview>
        </div>

        <div id="share-menu" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Share menu</Typography.H3>
            <Typography.Text variant="supporting">
                Labels split workspace and public actions in one menu.
            </Typography.Text>
            <ComponentPreview code={ShareMenuSrc}>
                <ShareMenu />
            </ComponentPreview>
        </div>

        <div id="sort-menu" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Sort menu</Typography.H3>
            <Typography.Text variant="supporting">
                Bind <Typography.InlineCode>value</Typography.InlineCode> on RadioGroup; the
                selected RadioItem shows a trailing checkmark.
            </Typography.Text>
            <ComponentPreview code={SortMenuSrc}>
                <SortMenu />
            </ComponentPreview>
        </div>

        <div id="configuration-menu" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Configuration submenu</Typography.H3>
            <Typography.Text variant="supporting">
                Each SubTrigger opens its SubContent on hover.
            </Typography.Text>
            <ComponentPreview code={ConfigurationSrc}>
                <Configuration />
            </ComponentPreview>
        </div>

        <div id="dynamic-width" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Dynamic width</Typography.H3>
            <Typography.Text variant="supporting">
                Set <Typography.InlineCode>dynamic</Typography.InlineCode> on Content or SubContent
                to size the panel to its widest item plus 16px.
            </Typography.Text>
            <ComponentPreview code={DynamicWidthSrc}>
                <DynamicWidth />
            </ComponentPreview>
        </div>
    </section>
</div>
