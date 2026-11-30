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
        PropSwitch
    } from '#lib/components/docs/index.js';
    import Basic from './examples/basic.svelte';
    import BasicSrc from './examples/basic.svelte?raw';
    import Description from './examples/description.svelte';
    import DescriptionSrc from './examples/description.svelte?raw';
    import Disabled from './examples/disabled.svelte';
    import DisabledSrc from './examples/disabled.svelte?raw';
    import Hero from './examples/hero.svelte';
    import {
        changedSwitchProps,
        type SwitchSettings,
        switchCode,
        switchDefaults
    } from './playground/playground';

    const meta = getComponentDocMeta('switch');

    let settings = $state<SwitchSettings>({
        ...switchDefaults
    });

    const heroCode = $derived(switchCode(settings));
    const changed = $derived(changedSwitchProps(settings));
    const morphKey = $derived(`${settings.label}-${settings.description}`);

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import { Switch } from '@sivir-ui/svelte/components/switch';

    let enabled = $state(false);
<\/script>

<Switch bind:checked={enabled} label="Email notifications" />`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
</script>

{#snippet heroProps()}
    <PropGroup title="Content">
        <PropSwitch label="Label" bind:checked={settings.label} />
        <PropSwitch label="Description" bind:checked={settings.description} />
    </PropGroup>
    <PropGroup title="State">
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
                A button with the switch role, for settings that apply as soon as they change. Use a
                Checkbox when the choice is saved with a form.
            </Typography.Text>
        </div>
        <DocsPager />
    </header>

    <!-- ─── Hero Example ──────────────────────────────────────────── -->
    <section id="hero" class="scroll-mt-20 flex flex-col gap-4">
        <ComponentPreview code={heroCode} props={heroProps} {changed}>
            <PreviewMorph key={morphKey}>
                <Hero
                    label={settings.label}
                    description={settings.description}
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
            Bind <Typography.InlineCode>checked</Typography.InlineCode> to read and set the state.
            The older <Typography.InlineCode>switched</Typography.InlineCode> prop still works.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
        <Typography.Text variant="supporting">
            Click, tap, or press Space or Enter to toggle, or drag the thumb across the track and
            release it on either side. The thumb follows a spring, stretches while pressed or
            moving, and the track fills with the primary color as the thumb travels. Clicking the
            label toggles the switch too. With reduced motion, the thumb moves without animating.
        </Typography.Text>
        <Typography.Text variant="supporting">
            Theme the motion with
            <Typography.InlineCode>--motion-duration-switch</Typography.InlineCode>
            (default <Typography.InlineCode>280ms</Typography.InlineCode>, lower is faster,
            <Typography.InlineCode>0ms</Typography.InlineCode>
            snaps) and
            <Typography.InlineCode>--motion-switch-stretch</Typography.InlineCode>
            (default
            <Typography.InlineCode>1</Typography.InlineCode>,
            <Typography.InlineCode>0</Typography.InlineCode>
            turns the stretch off).
        </Typography.Text>
    </section>

    <!-- ─── Examples ──────────────────────────────────────────────── -->
    <section id="examples" class="scroll-mt-20 flex flex-col gap-10">
        <div>
            <Typography.H2 class="docs-section-heading">Examples</Typography.H2>
        </div>

        <div id="basic" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Basic</Typography.H3>
            <Typography.Text variant="supporting">
                Bind each switch to its own state.
            </Typography.Text>
            <ComponentPreview code={BasicSrc}>
                <div class="w-full max-w-xs">
                    <Basic />
                </div>
            </ComponentPreview>
        </div>

        <div id="description" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">With description</Typography.H3>
            <Typography.Text variant="supporting">
                Pass <Typography.InlineCode>description</Typography.InlineCode> to add help text
                under the label.
            </Typography.Text>
            <ComponentPreview code={DescriptionSrc}>
                <div class="w-full max-w-sm">
                    <Description />
                </div>
            </ComponentPreview>
        </div>

        <div id="disabled" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Disabled</Typography.H3>
            <Typography.Text variant="supporting">
                A disabled switch keeps its state and ignores input.
            </Typography.Text>
            <ComponentPreview code={DisabledSrc}>
                <div class="w-full max-w-sm">
                    <Disabled />
                </div>
            </ComponentPreview>
        </div>
    </section>
</div>
