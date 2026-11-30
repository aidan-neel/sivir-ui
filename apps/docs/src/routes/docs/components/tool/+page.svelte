<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { getComponentDocMeta } from '#lib/component-docs.js';
    import DocsPager from '#lib/components/docs/docs-pager.svelte';
    import {
        ComponentPreview,
        InstallCommand,
        PropGroup,
        PropSwitch
    } from '#lib/components/docs/index.js';
    import CodingAgent from './examples/coding-agent.svelte';
    import CodingAgentSrc from './examples/coding-agent.svelte?raw';
    import Failed from './examples/failed.svelte';
    import FailedSrc from './examples/failed.svelte?raw';
    import Hero from './examples/hero.svelte';
    import Live from './examples/live.svelte';
    import LiveSrc from './examples/live.svelte?raw';
    import {
        changedToolProps,
        type ToolSettings,
        toolCode,
        toolDefaults
    } from './playground/playground';

    const meta = getComponentDocMeta('tool');

    let settings = $state<ToolSettings>({
        ...toolDefaults
    });

    const heroCode = $derived(toolCode(settings));
    const changed = $derived(changedToolProps(settings));

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import * as Tool from '@sivir-ui/svelte/components/tool';

    let running = $state(true);
<\/script>

<Tool.Root {running}>
    <Tool.Trigger status="Running tests" summary="Edited 2 files, ran tests" />
    <Tool.Content>
        <Tool.Call action="Read" target="src/lib/rate-limit.ts" />
        <Tool.Call action="Running" target="bun test" state="running" />
    </Tool.Content>
</Tool.Root>`;

    const usageCode2 = `<script lang="ts">
    import Terminal from '@lucide/svelte/icons/terminal';
    import * as Tool from '@sivir-ui/svelte/components/tool';

    const input = JSON.stringify({ command: 'bun test' }, null, 2);
<\/script>

<Tool.Root duration={3} open>
    <Tool.Trigger summary="Ran tests" />
    <Tool.Content>
        <Tool.Call action="Ran" target="bun test" state="error">
            {#snippet icon()}
                <Terminal />
            {/snippet}
            <Tool.Output label="Error">
                <pre>2 tests failed</pre>
            </Tool.Output>
            <Tool.Input>{input}</Tool.Input>
        </Tool.Call>
    </Tool.Content>
</Tool.Root>`;

    const usageCode3 = `<script lang="ts">
    import Wrench from '@lucide/svelte/icons/wrench';
    import * as Tool from '@sivir-ui/svelte/components/tool';

    let running = $state(true);
<\/script>

<Tool.Root {running}>
    <Tool.Trigger status="Running tests">
        {#snippet icon({ running: active })}
            <Wrench class={active ? 'animate-pulse' : ''} />
        {/snippet}
    </Tool.Trigger>
    <Tool.Content>
        <Tool.Call action="Running" target="bun test" state="running" />
    </Tool.Content>
</Tool.Root>`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
</script>

{#snippet heroProps()}
    <PropGroup title="State">
        <PropSwitch label="Running" bind:checked={settings.running} />
        <PropSwitch label="Failed" bind:checked={settings.failed} />
    </PropGroup>
    <PropGroup title="Content">
        <PropSwitch label="Icons" bind:checked={settings.icons} />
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
                Summarize a run of tool calls in one line, and let users open it to see each search,
                read, and command the assistant ran.
            </Typography.Text>
        </div>
        <DocsPager />
    </header>

    <section id="hero" class="scroll-mt-20 flex flex-col gap-4">
        <ComponentPreview code={heroCode} props={heroProps} {changed}>
            <Hero running={settings.running} failed={settings.failed} icons={settings.icons} />
        </ComponentPreview>
    </section>

    <section id="installation" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Installation</Typography.H2>
        <InstallCommand command={meta.install.cli} />
    </section>

    <section id="usage" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Usage</Typography.H2>
        <Typography.Text variant="supporting">
            Tool is styled to match Reasoning, so a run of tool calls sits beside a reasoning trace
            without a second visual language. Set
            <Typography.InlineCode>running</Typography.InlineCode>
            on
            <Typography.InlineCode>Root</Typography.InlineCode>
            while the calls run. Turning it on opens the calls and starts a timer.
            <Typography.InlineCode>Trigger</Typography.InlineCode>
            shows a shimmering <Typography.InlineCode>status</Typography.InlineCode>, such as
            “Running tests”, then settles into its
            <Typography.InlineCode>summary</Typography.InlineCode>. Without a summary it reads
            “Worked for” and the elapsed time. Pass
            <Typography.InlineCode>duration</Typography.InlineCode>
            in seconds to restore a saved transcript. Content mounts on its first open and stays
            mounted, so calls can keep arriving while it is closed.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
        <Typography.Text variant="supporting">
            Each <Typography.InlineCode>Call</Typography.InlineCode> sits on the rail with an
            <Typography.InlineCode>action</Typography.InlineCode>
            and a monospace
            <Typography.InlineCode>target</Typography.InlineCode>. A call with
            <Typography.InlineCode>state="running"</Typography.InlineCode>
            shimmers its action, and
            <Typography.InlineCode>state="error"</Typography.InlineCode>
            marks it failed. Calls blur in as they are added. Give a call an
            <Typography.InlineCode>icon</Typography.InlineCode>
            snippet to replace the dot on the rail. Give it children, usually
            <Typography.InlineCode>Output</Typography.InlineCode>
            and
            <Typography.InlineCode>Input</Typography.InlineCode>, and the row becomes a button that
            expands them.
        </Typography.Text>
        <CodeBlock code={usageCode2} lang="svelte" copy="overlay" />
        <Typography.Text variant="supporting">
            <Typography.InlineCode>Trigger</Typography.InlineCode>
            shows no icon by default. Pass an
            <Typography.InlineCode>icon</Typography.InlineCode>
            snippet to add one, or a
            <Typography.InlineCode>children</Typography.InlineCode>
            snippet to render your own label. Both receive
            <Typography.InlineCode>open</Typography.InlineCode>,
            <Typography.InlineCode>running</Typography.InlineCode>, and
            <Typography.InlineCode>seconds</Typography.InlineCode>.
        </Typography.Text>
        <CodeBlock code={usageCode3} lang="svelte" copy="overlay" />
    </section>

    <!-- ─── Examples ──────────────────────────────────────────────── -->
    <section id="examples" class="scroll-mt-20 flex flex-col gap-10">
        <div>
            <Typography.H2 class="docs-section-heading">Examples</Typography.H2>
        </div>

        <div id="coding-agent" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Coding agent</Typography.H3>
            <Typography.Text variant="supporting">
                A finished run with an icon on each call and the test output expanded.
            </Typography.Text>
            <ComponentPreview code={CodingAgentSrc}>
                <CodingAgent />
            </ComponentPreview>
        </div>

        <div id="live-calls" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Live calls</Typography.H3>
            <Typography.Text variant="supporting">
                Root times the run while <Typography.InlineCode>running</Typography.InlineCode> is
                on, and each call crossfades from “Reading” to “Read” as it finishes.
            </Typography.Text>
            <ComponentPreview code={LiveSrc}>
                <div class="w-full max-w-xl">
                    <Live />
                </div>
            </ComponentPreview>
        </div>

        <div id="failed-call" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Failed call</Typography.H3>
            <Typography.Text variant="supporting">
                <Typography.InlineCode>state="error"</Typography.InlineCode>
                marks a call as failed, and its
                <Typography.InlineCode>Output</Typography.InlineCode>
                shows the error.
            </Typography.Text>
            <ComponentPreview code={FailedSrc}>
                <Failed />
            </ComponentPreview>
        </div>
    </section>
</div>
