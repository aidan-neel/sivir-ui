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
        PropSegmented,
        PropSwitch
    } from '#lib/components/docs/index.js';
    import Approval from './examples/approval.svelte';
    import ApprovalSrc from './examples/approval.svelte?raw';
    import Details from './examples/details.svelte';
    import DetailsSrc from './examples/details.svelte?raw';
    import Failed from './examples/failed.svelte';
    import FailedSrc from './examples/failed.svelte?raw';
    import Hero from './examples/hero.svelte';
    import Live from './examples/live.svelte';
    import LiveSrc from './examples/live.svelte?raw';
    import {
        changedToolProps,
        type ToolSettings,
        toolCode,
        toolDefaults,
        toolStages
    } from './playground/playground';

    const meta = getComponentDocMeta('tool');

    let settings = $state<ToolSettings>({
        ...toolDefaults
    });

    const heroCode = $derived(toolCode(settings));
    const changed = $derived(changedToolProps(settings));

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import FileText from '@lucide/svelte/icons/file-text';
    import Terminal from '@lucide/svelte/icons/terminal';
    import * as Tool from '@sivir-ui/svelte/components/tool';

    let running = $state(true);
<\/script>

{#snippet file()}<FileText />{/snippet}
{#snippet terminal()}<Terminal />{/snippet}

<Tool.Root {running}>
    <Tool.Strip>
        <Tool.Call action="Read" target="cart.ts, merge-carts.ts" count={2} icon={file} />
        <Tool.Call action="Running" target="bun test" state="running" icon={terminal} />
        <Tool.Time />
    </Tool.Strip>
</Tool.Root>`;

    const usageCode2 = `<script lang="ts">
    import * as Tool from '@sivir-ui/svelte/components/tool';

    let selected = $state<string | undefined>('test');
<\/script>

<Tool.Root duration={12} bind:value={selected}>
    <Tool.Strip>
        <Tool.Call value="test" action="Ran" target="bun test" state="error">2 failed</Tool.Call>
        <Tool.Time />
    </Tool.Strip>
    <Tool.Detail value="test">
        <Tool.Input label="Input">bun test checkout</Tool.Input>
        <Tool.Output label="Output">2 tests failed</Tool.Output>
    </Tool.Detail>
</Tool.Root>`;

    const usageCode3 = `<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Tool from '@sivir-ui/svelte/components/tool';

    function push() {}
    function skip() {}
<\/script>

<Tool.Root>
    <Tool.Strip>
        <Tool.Call action="Push" target="fix/guest-discount" state="approval" />
        <Tool.Actions>
            <Button onclick={push}>Allow</Button>
            <Button variant="ghost" onclick={skip}>Deny</Button>
        </Tool.Actions>
    </Tool.Strip>
</Tool.Root>`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
</script>

{#snippet heroProps()}
    <PropGroup title="State">
        <PropSegmented label="Run" bind:value={settings.stage} options={toolStages} />
    </PropGroup>
    <PropGroup title="Content">
        <PropSwitch label="Icons" bind:checked={settings.icons} />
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
                Show everything an assistant did on one line. The current step says what it is
                doing, finished steps shrink to icons, and any of them opens to show its details.
            </Typography.Text>
        </header>

        <section id="hero" class="scroll-mt-20">
            <ComponentPreview code={heroCode} props={heroProps} {changed}>
                <Hero stage={settings.stage} icons={settings.icons} />
            </ComponentPreview>
        </section>
    </div>

    <DocsSection id="installation" title="Installation">
        <InstallCommand slug={meta.slug} />
    </DocsSection>

    <DocsSection id="usage" title="Usage">
        <Typography.Text variant="supporting">
            Add a <Typography.InlineCode>Call</Typography.InlineCode> to the
            <Typography.InlineCode>Strip</Typography.InlineCode>
            for each step, with an
            <Typography.InlineCode>action</Typography.InlineCode>
            and a
            <Typography.InlineCode>target</Typography.InlineCode>. A finished call is an icon that
            names itself on hover or focus, and selecting it shows its label. A call with
            <Typography.InlineCode>state="running"</Typography.InlineCode>
            always shows its label, with a spinner in place of the icon. Set
            <Typography.InlineCode>count</Typography.InlineCode>
            when one call stands for several, such as two files read in a row. Set
            <Typography.InlineCode>running</Typography.InlineCode>
            on
            <Typography.InlineCode>Root</Typography.InlineCode>
            while the assistant works and
            <Typography.InlineCode>Time</Typography.InlineCode>
            counts up. Pass
            <Typography.InlineCode>duration</Typography.InlineCode>
            in seconds to restore a saved transcript.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
        <Typography.Text variant="supporting">
            Give a call a <Typography.InlineCode>value</Typography.InlineCode> and add a
            <Typography.InlineCode>Detail</Typography.InlineCode>
            with the same value to open its input, output, or a file diff under the strip. Bind
            <Typography.InlineCode>value</Typography.InlineCode>
            on
            <Typography.InlineCode>Root</Typography.InlineCode>
            to choose which one is open. Children of a call are a short result, such as lines
            changed, shown after its target.
        </Typography.Text>
        <CodeBlock code={usageCode2} lang="svelte" copy="overlay" />
        <Typography.Text variant="supporting">
            Use <Typography.InlineCode>state="approval"</Typography.InlineCode> for a step that
            needs permission, and put the buttons in
            <Typography.InlineCode>Actions</Typography.InlineCode>
            right after it.
        </Typography.Text>
        <CodeBlock code={usageCode3} lang="svelte" copy="overlay" />
    </DocsSection>

    <DocsSection id="examples" title="Examples">
        <DocsSubsection id="live-run" title="Live run">
            <Typography.Text variant="supporting">
                Each step shows its label while it runs, then shrinks to an icon as the next one
                starts.
            </Typography.Text>
            <ComponentPreview code={LiveSrc}>
                <div class="w-full max-w-xl">
                    <Live />
                </div>
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="approval" title="Approval">
            <Typography.Text variant="supporting">
                The run waits on a step until someone allows or denies it.
            </Typography.Text>
            <ComponentPreview code={ApprovalSrc}>
                <Approval />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="details" title="Details">
            <Typography.Text variant="supporting">
                Select a step to open what went in and what came back. Only one is open at a time.
            </Typography.Text>
            <ComponentPreview code={DetailsSrc}>
                <Details />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="failed-call" title="Failed call">
            <Typography.Text variant="supporting">
                A failed step keeps its label. Set
                <Typography.InlineCode>value</Typography.InlineCode>
                to open its error straight away.
            </Typography.Text>
            <ComponentPreview code={FailedSrc}>
                <Failed />
            </ComponentPreview>
        </DocsSubsection>
    </DocsSection>
</div>
