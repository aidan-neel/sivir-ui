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
    import Composed from './examples/composed.svelte';
    import ComposedSrc from './examples/composed.svelte?raw';
    import Disabled from './examples/disabled.svelte';
    import DisabledSrc from './examples/disabled.svelte?raw';
    import Hero from './examples/hero.svelte';
    import Stepped from './examples/stepped.svelte';
    import SteppedSrc from './examples/stepped.svelte?raw';
    import {
        changedSliderProps,
        type SliderSettings,
        type SliderStep,
        sliderCode,
        sliderDefaults
    } from './playground/playground';

    const meta = getComponentDocMeta('slider');

    const stepOptions: {
        value: SliderStep;
        label: string;
    }[] = [
        {
            value: '1',
            label: '1'
        },
        {
            value: '5',
            label: '5'
        },
        {
            value: '10',
            label: '10'
        }
    ];

    let settings = $state<SliderSettings>({
        ...sliderDefaults
    });

    const heroCode = $derived(sliderCode(settings));
    const changed = $derived(changedSliderProps(settings));

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import { Slider } from '@sivir-ui/svelte/components/slider';

    let opacity = $state(72);

    function formatPercent(value: number) {
        return \`\${value}%\`;
    }
<\/script>

<Slider bind:value={opacity} label="Opacity" format={formatPercent} />`;

    const compositionCode = `<script lang="ts">
    import * as Slider from '@sivir-ui/svelte/components/slider';

    let exposure = $state(0);

    function format(value: number) {
        return \`\${value.toFixed(1)} EV\`;
    }
<\/script>

<Slider.Root bind:value={exposure} min={-2} max={2} step={0.1} {format}>
    <Slider.Range />
    <Slider.Thumb />
    <Slider.Label>Exposure</Slider.Label>
    <Slider.Value />
</Slider.Root>`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
</script>

{#snippet heroProps()}
    <PropGroup title="Behavior">
        <PropRow label="Step">
            <PropSegmented
                label="Step"
                size="sm"
                options={stepOptions}
                bind:value={settings.step}
            />
        </PropRow>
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
    <header class="flex items-start justify-between gap-4">
        <div>
            <Typography.H1>{meta.title}</Typography.H1>
            <Typography.Text variant="lead" class="mt-2 max-w-2xl">
                Scrub a numeric value by dragging anywhere in the field. The label and value sit
                inside the control, so a panel of adjustments reads as one column.
            </Typography.Text>
        </div>
        <DocsPager />
    </header>

    <section id="hero" class="scroll-mt-20 flex flex-col gap-4">
        <ComponentPreview code={heroCode} props={heroProps} {changed}>
            <div class="w-full max-w-xs">
                <Hero step={Number(settings.step)} disabled={settings.disabled} />
            </div>
        </ComponentPreview>
    </section>

    <section id="installation" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Installation</Typography.H2>
        <InstallCommand command={meta.install.cli} />
    </section>

    <section id="usage" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Usage</Typography.H2>
        <Typography.Text variant="supporting">
            Import <Typography.InlineCode>{'{ Slider }'}</Typography.InlineCode> for the complete
            control, and bind <Typography.InlineCode>value</Typography.InlineCode> to read and set
            the number.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
        <Typography.Text variant="supporting">
            The value runs from 0 to 100 in steps of 1 unless you set
            <Typography.InlineCode>min</Typography.InlineCode>,
            <Typography.InlineCode>max</Typography.InlineCode>, and
            <Typography.InlineCode>step</Typography.InlineCode>. Pass
            <Typography.InlineCode>format</Typography.InlineCode>
            to display units; screen readers hear the same text. Use
            <Typography.InlineCode>onValueChange</Typography.InlineCode>
            for live previews and
            <Typography.InlineCode>onValueCommit</Typography.InlineCode>
            for work that should run once, when the pointer is released or a key changes the value.
            Pass
            <Typography.InlineCode>name</Typography.InlineCode>
            to submit the value with a form.
        </Typography.Text>

        <div id="interactions" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Interactions</Typography.H3>
            <ul class="flex list-disc flex-col gap-2 ps-5 text-sm text-foreground-muted">
                <li>
                    The fill springs to the pressed point, then tracks the pointer closely while you
                    drag. Coarse steps glide between stops instead of jumping.
                </li>
                <li>
                    Dragging past either end stretches the field against the limit, and it settles
                    back on release. Pressing an arrow key at the limit gives the same small push.
                </li>
                <li>
                    The thumb grows on hover and press, and fades out while it passes behind the
                    label or value so the text stays legible.
                </li>
                <li>
                    On touch, the field waits for a horizontal drag or a tap, so vertical scrolling
                    over it never changes the value.
                </li>
                <li>
                    Arrow keys move by
                    <Typography.InlineCode>step</Typography.InlineCode>, Shift with an arrow moves
                    by ten steps, and Home and End jump to the limits.
                </li>
                <li>
                    With
                    <Typography.InlineCode>editable</Typography.InlineCode>, clicking the value, or
                    pressing Enter while the slider is focused, turns it into a text field. Enter or
                    blur commits the number, snapped to
                    <Typography.InlineCode>step</Typography.InlineCode>
                    and clamped to the limits, and Escape cancels. Units such as
                    <Typography.InlineCode>px</Typography.InlineCode>
                    are ignored; pass
                    <Typography.InlineCode>parse</Typography.InlineCode>
                    to read other formats. Pressing on the value edits instead of scrubbing.
                </li>
                <li>
                    With reduced motion, the fill moves instantly and the field never stretches.
                </li>
            </ul>
        </div>
    </section>

    <section id="composition" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Composition</Typography.H2>
        <Typography.Text variant="supporting">
            A slider without children renders
            <Typography.InlineCode>Range</Typography.InlineCode>,
            <Typography.InlineCode>Thumb</Typography.InlineCode>,
            <Typography.InlineCode>Label</Typography.InlineCode>
            (when
            <Typography.InlineCode>label</Typography.InlineCode>
            is set), and
            <Typography.InlineCode>Value</Typography.InlineCode>. Import the parts as a namespace
            and compose them to omit, reorder, or restyle one. The root is a
            <Typography.InlineCode>label</Typography.InlineCode>
            element, so
            <Typography.InlineCode>Label</Typography.InlineCode>
            text names the slider; without it, pass
            <Typography.InlineCode>label</Typography.InlineCode>
            to the root.
        </Typography.Text>
        <Typography.Text variant="supporting">
            The namespace import <Typography.InlineCode>import * as Slider</Typography.InlineCode>
            exposes the parts.
            <Typography.InlineCode>Slider.Root</Typography.InlineCode>
            is the same component as the named
            <Typography.InlineCode>Slider</Typography.InlineCode>
            export.
        </Typography.Text>
        <CodeBlock code={compositionCode} lang="svelte" copy="overlay" />
    </section>

    <section id="examples" class="scroll-mt-20 flex flex-col gap-10">
        <div>
            <Typography.H2 class="docs-section-heading">Examples</Typography.H2>
        </div>

        <div id="composed" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Custom composition</Typography.H3>
            <Typography.Text variant="supporting">
                This slider drops the thumb, tints the range, puts the value first, and applies the
                exposure only when the drag ends.
            </Typography.Text>
            <ComponentPreview code={ComposedSrc}>
                <div class="w-full max-w-xs">
                    <Composed />
                </div>
            </ComponentPreview>
        </div>

        <div id="stepped" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">With step and units</Typography.H3>
            <Typography.Text variant="supporting">
                Set <Typography.InlineCode>min</Typography.InlineCode>,
                <Typography.InlineCode>max</Typography.InlineCode>, and
                <Typography.InlineCode>step</Typography.InlineCode>, and pass
                <Typography.InlineCode>format</Typography.InlineCode>
                to show units.
            </Typography.Text>
            <ComponentPreview code={SteppedSrc}>
                <div class="w-full max-w-xs">
                    <Stepped />
                </div>
            </ComponentPreview>
        </div>

        <div id="disabled" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Disabled</Typography.H3>
            <Typography.Text variant="supporting">
                A disabled slider shows its value but ignores input.
            </Typography.Text>
            <ComponentPreview code={DisabledSrc}>
                <div class="w-full max-w-xs">
                    <Disabled />
                </div>
            </ComponentPreview>
        </div>
    </section>
</div>
