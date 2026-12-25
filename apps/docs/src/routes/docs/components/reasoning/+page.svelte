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
    import InMessage from './examples/message.svelte';
    import InMessageSrc from './examples/message.svelte?raw';
    import Sources from './examples/sources.svelte';
    import SourcesSrc from './examples/sources.svelte?raw';
    import Stopped from './examples/stopped.svelte';
    import StoppedSrc from './examples/stopped.svelte?raw';
    import Streaming from './examples/streaming.svelte';
    import StreamingSrc from './examples/streaming.svelte?raw';
    import {
        changedReasoningProps,
        type ReasoningSettings,
        type ReasoningState,
        reasoningCode,
        reasoningDefaults
    } from './playground/playground';

    const meta = getComponentDocMeta('reasoning');

    const stateOptions: {
        value: ReasoningState;
        label: string;
    }[] = [
        {
            value: 'thinking',
            label: 'Thinking'
        },
        {
            value: 'done',
            label: 'Done'
        },
        {
            value: 'stopped',
            label: 'Stopped'
        }
    ];

    let settings = $state<ReasoningSettings>({
        ...reasoningDefaults
    });

    const heroCode = $derived(reasoningCode(settings));
    const changed = $derived(changedReasoningProps(settings));

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import * as Reasoning from '@sivir-ui/svelte/components/reasoning';

    let streaming = $state(true);
    let thought = $state('Checking whether codes can stack');
<\/script>

{#snippet avatar()}
    <img src="/avatars/ada.svg" alt="" />
{/snippet}

<Reasoning.Root {streaming}>
    <Reasoning.Trigger name="Ada" {avatar} status={thought} />
    <Reasoning.Content>
        <p>Checkout accepts one code, so a second one replaces the first.</p>
    </Reasoning.Content>
</Reasoning.Root>`;

    const messageCode = `<script lang="ts">
    import * as Message from '@sivir-ui/svelte/components/message';
    import * as Reasoning from '@sivir-ui/svelte/components/reasoning';

    let thinking = $state(true);
    let thought = $state('Checking whether codes can stack');
<\/script>

<Message.Root from="assistant" status={thinking ? 'streaming' : 'idle'}>
    {#if !thinking}
        <Message.Content>
            <Reasoning.Root duration={12}>
                <Reasoning.Trigger />
                <Reasoning.Content>
                    <p>Checkout accepts one code, so a second one replaces the first.</p>
                </Reasoning.Content>
            </Reasoning.Root>
            <p>The merge keeps the code that saves more.</p>
        </Message.Content>
    {/if}
    <Message.Signature name="Ada" status={thinking ? thought : undefined} />
</Message.Root>`;

    const stepsCode = `<script lang="ts">
    import * as Reasoning from '@sivir-ui/svelte/components/reasoning';
    import Globe from '@lucide/svelte/icons/globe';
<\/script>

<Reasoning.Root duration={12} open>
    <Reasoning.Trigger />
    <Reasoning.Content>
        <Reasoning.Steps>
            <Reasoning.Step title="Searched 3 websites" collapsible>
                {#snippet icon()}
                    <Globe />
                {/snippet}
                <p>svelte.dev, developer.mozilla.org, and web.dev</p>
            </Reasoning.Step>
            <Reasoning.Step title="Planning the layout" status="active">
                Name each step as it happens.
            </Reasoning.Step>
        </Reasoning.Steps>
    </Reasoning.Content>
</Reasoning.Root>`;

    const triggerIconCode = `<script lang="ts">
    import * as Reasoning from '@sivir-ui/svelte/components/reasoning';

    let streaming = $state(true);
    let status = $state('Searching the web');
<\/script>

<Reasoning.Root {streaming}>
    <Reasoning.Trigger {status}>
        {#snippet icon(state)}
            <Reasoning.Orb active={state.streaming} />
        {/snippet}
    </Reasoning.Trigger>
    <Reasoning.Content>
        <p>Looking up the latest release notes.</p>
    </Reasoning.Content>
</Reasoning.Root>`;

    const restoredCode = `<script lang="ts">
    import * as Reasoning from '@sivir-ui/svelte/components/reasoning';
<\/script>

<Reasoning.Root duration={42}>
    <Reasoning.Trigger />
    <Reasoning.Content>
        <p>Compared the incident timestamp with the last five deployments.</p>
    </Reasoning.Content>
</Reasoning.Root>`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
</script>

{#snippet heroProps()}
    <PropGroup title="Root">
        <PropRow label="State">
            <PropSegmented
                label="State"
                size="sm"
                options={stateOptions}
                bind:value={settings.state}
            />
        </PropRow>
    </PropGroup>
    <PropGroup title="Trigger">
        <PropSwitch label="Name and avatar" bind:checked={settings.identity} />
        <PropSwitch label="Summary" bind:checked={settings.summary} />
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
                One line shows what the model is thinking right now, and each thought rolls into the
                next. When it finishes, the line says how long it took and opens to the full trace.
            </Typography.Text>
        </header>

        <section id="hero" class="scroll-mt-20">
            <ComponentPreview code={heroCode} props={heroProps} {changed}>
                <div class="w-full max-w-xl">
                    <Hero bind:settings />
                </div>
            </ComponentPreview>
        </section>
    </div>

    <DocsSection id="installation" title="Installation">
        <InstallCommand slug={meta.slug} />
    </DocsSection>

    <DocsSection id="usage" title="Usage">
        <DocsSubsection id="usage-live-reasoning" title="Live reasoning">
            <Typography.Text variant="supporting">
                Turn on <Typography.InlineCode>streaming</Typography.InlineCode> on
                <Typography.InlineCode>Root</Typography.InlineCode>
                while the model thinks, and pass each new thought as
                <Typography.InlineCode>status</Typography.InlineCode>
                on
                <Typography.InlineCode>Trigger</Typography.InlineCode>. The seconds count up at the
                end of the row. When streaming ends, the line reads Thought for 12s, or your
                <Typography.InlineCode>summary</Typography.InlineCode>. The trace stays closed until
                someone opens it. Start with
                <Typography.InlineCode>open</Typography.InlineCode>
                to show it as it arrives.
            </Typography.Text>
            <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
        </DocsSubsection>

        <DocsSubsection id="usage-message" title="In a message">
            <Typography.Text variant="supporting">
                <Typography.InlineCode>Message.Signature</Typography.InlineCode>
                already shows who is replying, so let it carry the current thought too. Add
                <Typography.InlineCode>Reasoning</Typography.InlineCode>
                without a name above the answer once thinking ends.
            </Typography.Text>
            <CodeBlock code={messageCode} lang="svelte" copy="overlay" />
        </DocsSubsection>

        <DocsSubsection id="usage-steps" title="Steps">
            <Typography.Text variant="supporting">
                Compose
                <Typography.InlineCode>Steps</Typography.InlineCode>
                and
                <Typography.InlineCode>Step</Typography.InlineCode>
                inside
                <Typography.InlineCode>Content</Typography.InlineCode>
                for a trail joined by a rail. An
                <Typography.InlineCode>active</Typography.InlineCode>
                step shimmers its title, an
                <Typography.InlineCode>icon</Typography.InlineCode>
                snippet replaces the dot, and
                <Typography.InlineCode>collapsible</Typography.InlineCode>
                turns the title into a toggle for the body.
            </Typography.Text>
            <CodeBlock code={stepsCode} lang="svelte" copy="overlay" />
        </DocsSubsection>

        <DocsSubsection id="usage-trigger-icon" title="Trigger icon">
            <Typography.Text variant="supporting">
                Pass an <Typography.InlineCode>icon</Typography.InlineCode> snippet to show
                something before the label. It receives the trigger state, so
                <Typography.InlineCode>Orb</Typography.InlineCode>
                can fill while
                <Typography.InlineCode>streaming</Typography.InlineCode>
                is on, or you can render any 14px icon.
            </Typography.Text>
            <CodeBlock code={triggerIconCode} lang="svelte" copy="overlay" />
        </DocsSubsection>

        <DocsSubsection id="usage-restored-transcripts" title="Restored transcripts">
            <Typography.Text variant="supporting">
                The trigger measures elapsed time while
                <Typography.InlineCode>streaming</Typography.InlineCode>
                is on. For a saved conversation, pass the recorded
                <Typography.InlineCode>duration</Typography.InlineCode>
                in seconds on
                <Typography.InlineCode>Root</Typography.InlineCode>
                instead.
            </Typography.Text>
            <CodeBlock code={restoredCode} lang="svelte" copy="overlay" />
        </DocsSubsection>
    </DocsSection>

    <DocsSection id="examples" title="Examples">
        <DocsSubsection id="in-a-message" title="In a message">
            <Typography.Text variant="supporting">
                The signature shows each thought, then the finished reasoning moves above the
                answer.
            </Typography.Text>
            <ComponentPreview code={InMessageSrc}>
                <div class="w-full max-w-xl">
                    <InMessage />
                </div>
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="stopped" title="Stopped">
            <Typography.Text variant="supporting">
                Set <Typography.InlineCode>stopped</Typography.InlineCode> when thinking was cut
                short, and offer a way to run it again in
                <Typography.InlineCode>action</Typography.InlineCode>.
            </Typography.Text>
            <ComponentPreview code={StoppedSrc}>
                <div class="w-full max-w-xl">
                    <Stopped />
                </div>
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="live-steps" title="Live steps">
            <Typography.Text variant="supporting">
                Start open and add a step for each thought when people want to follow along.
            </Typography.Text>
            <ComponentPreview code={StreamingSrc}>
                <div class="w-full max-w-xl">
                    <Streaming />
                </div>
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="searched-sources" title="Searched sources">
            <Typography.Text variant="supporting">
                List the sources inside a collapsible step so the trail stays short.
            </Typography.Text>
            <ComponentPreview code={SourcesSrc}>
                <div class="w-full max-w-xl">
                    <Sources />
                </div>
            </ComponentPreview>
        </DocsSubsection>
    </DocsSection>
</div>
