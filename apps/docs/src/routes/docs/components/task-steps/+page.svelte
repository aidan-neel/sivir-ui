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
    import Failed from './examples/failed.svelte';
    import FailedSrc from './examples/failed.svelte?raw';
    import Hero from './examples/hero.svelte';
    import {
        changedTaskStepsProps,
        type TaskStepsCurrent,
        type TaskStepsSettings,
        taskStepsCode,
        taskStepsDefaults
    } from './playground/playground';

    const meta = getComponentDocMeta('task-steps');

    const currentOptions: {
        value: TaskStepsCurrent;
        label: string;
    }[] = [
        {
            value: '0',
            label: '0'
        },
        {
            value: '1',
            label: '1'
        },
        {
            value: '2',
            label: '2'
        },
        {
            value: '3',
            label: '3'
        },
        {
            value: '4',
            label: '4'
        }
    ];

    let settings = $state<TaskStepsSettings>({
        ...taskStepsDefaults
    });

    const heroCode = $derived(taskStepsCode(settings));
    const changed = $derived(changedTaskStepsProps(settings));

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import { type TaskStep, TaskSteps } from '@sivir-ui/svelte/components/task-steps';

    const steps: TaskStep[] = [
        { id: 'build', label: 'Building', meta: '12s' },
        { id: 'test', label: 'Testing' }
    ];
<\/script>

<TaskSteps {steps} current={1} label="Deploy progress" />`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
</script>

{#snippet heroProps()}
    <PropGroup title="Progress">
        <PropRow label="Current">
            <PropSegmented
                label="Current"
                size="sm"
                options={currentOptions}
                bind:value={settings.current}
            />
        </PropRow>
        <PropSwitch label="Failed" bind:checked={settings.failed} />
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
                The running step shows a spinner, and finished steps show a check. Screen readers
                hear one sentence per step, such as “Building, step 2 of 4.”, after the step has
                been current for half a second.
            </Typography.Text>
        </div>
        <DocsPager />
    </header>

    <section id="hero" class="scroll-mt-20 flex flex-col gap-4">
        <ComponentPreview code={heroCode} props={heroProps} {changed} refreshable>
            <div class="w-full max-w-sm">
                <Hero current={Number(settings.current)} failed={settings.failed} />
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
            <Typography.InlineCode>current</Typography.InlineCode>
            is the zero-based index of the running step, and steps before it show as done. Set it to
            <Typography.InlineCode>steps.length</Typography.InlineCode>
            when every step has finished, or set
            <Typography.InlineCode>failed</Typography.InlineCode>
            to mark the current step as failed. A step's
            <Typography.InlineCode>meta</Typography.InlineCode>, such as its duration, appears once
            the step is done.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </section>

    <!-- ─── Examples ──────────────────────────────────────────────── -->
    <section id="examples" class="scroll-mt-20 flex flex-col gap-10">
        <div>
            <Typography.H2 class="docs-section-heading">Examples</Typography.H2>
        </div>

        <div id="failed" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Failed step</Typography.H3>
            <Typography.Text variant="supporting">
                Set <Typography.InlineCode>failed</Typography.InlineCode> to mark the current step
                as failed.
            </Typography.Text>
            <ComponentPreview code={FailedSrc}>
                <div class="w-full max-w-sm">
                    <Failed />
                </div>
            </ComponentPreview>
        </div>
    </section>
</div>
