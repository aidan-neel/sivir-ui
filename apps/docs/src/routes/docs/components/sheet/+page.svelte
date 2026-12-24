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
        PropSegmented,
        PropSwitch
    } from '#lib/components/docs/index.js';
    import Hero from './examples/hero.svelte';
    import HeroSrc from './examples/hero.svelte?raw';
    import KeepOpen from './examples/keep-open.svelte';
    import KeepOpenSrc from './examples/keep-open.svelte?raw';
    import Left from './examples/left.svelte';
    import LeftSrc from './examples/left.svelte?raw';
    import {
        changedSheetProps,
        type SheetSettings,
        type SheetSide,
        sheetCode,
        sheetDefaults
    } from './playground/playground';

    const meta = getComponentDocMeta('sheet');

    const sideOptions: {
        value: SheetSide;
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

    let settings = $state<SheetSettings>({
        ...sheetDefaults
    });

    const heroCode = $derived(sheetCode(HeroSrc, settings));
    const changed = $derived(changedSheetProps(settings));

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Sheet from '@sivir-ui/svelte/components/sheet';
    import { Shortcut } from '@sivir-ui/svelte/components/shortcut';

    let open = $state(false);
<\/script>

<Sheet.Root bind:open>
    <Sheet.Trigger>Edit profile</Sheet.Trigger>
    <Sheet.Content side="right">
        <Sheet.Header>
            <Sheet.Title>Edit profile</Sheet.Title>
            <Sheet.Description>Your name and photo are visible to your team.</Sheet.Description>
        </Sheet.Header>
        <!-- form fields -->
        <Sheet.Footer>
            <Sheet.Close>Cancel <Shortcut shortcut="esc" /></Sheet.Close>
            <Button onclick={() => (open = false)}>Save <Shortcut shortcut="enter" /></Button>
        </Sheet.Footer>
    </Sheet.Content>
</Sheet.Root>`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
</script>

{#snippet heroProps()}
    <PropGroup title="Content">
        <PropRow label="Side">
            <PropSegmented
                label="Side"
                size="sm"
                options={sideOptions}
                bind:value={settings.side}
            />
        </PropRow>
        <PropSwitch label="Close on outside click" bind:checked={settings.allowClickOutside} />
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
                A drawer that slides in from the left or right edge. It traps focus and closes on
                Escape, an outside click, or the close button in its header.
            </Typography.Text>
        </header>

        <section id="hero" class="scroll-mt-20">
            <ComponentPreview code={heroCode} props={heroProps} {changed}>
                <Hero side={settings.side} allowClickOutside={settings.allowClickOutside} />
            </ComponentPreview>
        </section>
    </div>

    <DocsSection id="installation" title="Installation">
        <InstallCommand slug={meta.slug} />
    </DocsSection>

    <DocsSection id="usage" title="Usage">
        <Typography.Text variant="supporting">
            Set <Typography.InlineCode>side</Typography.InlineCode> on
            <Typography.InlineCode>Sheet.Content</Typography.InlineCode>
            to
            <Typography.InlineCode>left</Typography.InlineCode>
            or
            <Typography.InlineCode>right</Typography.InlineCode>
            (the default). Pass
            <Typography.InlineCode>{'allowClickOutside={false}'}</Typography.InlineCode>
            to keep it open when someone clicks outside. A custom
            <Typography.InlineCode>onclick</Typography.InlineCode>
            on
            <Typography.InlineCode>Sheet.Close</Typography.InlineCode>
            replaces its close behavior, so set
            <Typography.InlineCode>open</Typography.InlineCode>
            to false yourself.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </DocsSection>

    <DocsSection id="examples" title="Examples">
        <DocsSubsection id="left" title="Left side">
            <Typography.Text variant="supporting">
                Set <Typography.InlineCode>side="left"</Typography.InlineCode> for navigation, and
                close the sheet when an item is picked.
            </Typography.Text>
            <ComponentPreview code={LeftSrc}>
                <Left />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="keep-open" title="Ignore outside clicks">
            <Typography.Text variant="supporting">
                Pass <Typography.InlineCode>{'allowClickOutside={false}'}</Typography.InlineCode> so
                a stray click cannot discard an edit.
            </Typography.Text>
            <ComponentPreview code={KeepOpenSrc}>
                <KeepOpen />
            </ComponentPreview>
        </DocsSubsection>
    </DocsSection>
</div>
