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
    import Determinate from './examples/determinate.svelte';
    import DeterminateSrc from './examples/determinate.svelte?raw';
    import Hero from './examples/hero.svelte';
    import Indeterminate from './examples/indeterminate.svelte';
    import IndeterminateSrc from './examples/indeterminate.svelte?raw';
    import WithLabel from './examples/with-label.svelte';
    import WithLabelSrc from './examples/with-label.svelte?raw';
    import {
        changedProgressProps,
        type ProgressSettings,
        type ProgressValue,
        progressCode,
        progressDefaults
    } from './playground/playground';

    const meta = getComponentDocMeta('progress');

    const valueOptions: {
        value: ProgressValue;
        label: string;
    }[] = [
        {
            value: '0',
            label: '0'
        },
        {
            value: '35',
            label: '35'
        },
        {
            value: '65',
            label: '65'
        },
        {
            value: '100',
            label: '100'
        }
    ];

    let settings = $state<ProgressSettings>({
        ...progressDefaults
    });

    const heroCode = $derived(progressCode(settings));
    const changed = $derived(changedProgressProps(settings));

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import { Progress } from '@sivir-ui/svelte/components/progress';
<\/script>

<Progress value={28} />
<Progress indeterminate />`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
</script>

{#snippet heroProps()}
    <PropGroup title="State">
        <PropRow label="Value">
            <PropSegmented
                label="Value"
                size="sm"
                options={valueOptions}
                bind:value={settings.value}
            />
        </PropRow>
        <PropSwitch label="Indeterminate" bind:checked={settings.indeterminate} />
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
                The bar fills to value out of max. Pass indeterminate when you can't measure
                progress; the bar then loops and ignores value.
            </Typography.Text>
        </header>

        <section id="hero" class="scroll-mt-20">
            <ComponentPreview code={heroCode} props={heroProps} {changed}>
                <div class="w-full max-w-md">
                    <Hero value={Number(settings.value)} indeterminate={settings.indeterminate} />
                </div>
            </ComponentPreview>
        </section>
    </div>

    <DocsSection id="installation" title="Installation">
        <InstallCommand slug={meta.slug} />
    </DocsSection>

    <DocsSection id="usage" title="Usage">
        <Typography.Text variant="supporting">
            <Typography.InlineCode>value</Typography.InlineCode>
            defaults to 0 and
            <Typography.InlineCode>max</Typography.InlineCode>
            to 100. Values outside that range are clamped. Progress renders no label, so place one
            next to it.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </DocsSection>

    <DocsSection id="examples" title="Examples">
        <DocsSubsection id="determinate" title="Determinate">
            <Typography.Text variant="supporting">
                Show a known amount of work, such as bytes downloaded out of a total.
            </Typography.Text>
            <ComponentPreview code={DeterminateSrc}>
                <div class="w-full max-w-md">
                    <Determinate />
                </div>
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="indeterminate" title="Indeterminate">
            <Typography.Text variant="supporting">
                Loop the bar while a task runs without a measurable end.
            </Typography.Text>
            <ComponentPreview code={IndeterminateSrc}>
                <div class="w-full max-w-md">
                    <Indeterminate />
                </div>
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="with-label" title="With label">
            <Typography.Text variant="supporting">
                Pair the bar with a task name and percentage, since Progress renders no label.
            </Typography.Text>
            <ComponentPreview code={WithLabelSrc}>
                <div class="w-full max-w-md">
                    <WithLabel />
                </div>
            </ComponentPreview>
        </DocsSubsection>
    </DocsSection>
</div>
