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
        PropSegmented
    } from '#lib/components/docs/index.js';

    import Code from './examples/code.svelte';
    import CodeSrc from './examples/code.svelte?raw';
    import Cumulative from './examples/cumulative.svelte';
    import CumulativeSrc from './examples/cumulative.svelte?raw';
    import Hero from './examples/hero.svelte';
    import Speed from './examples/speed.svelte';
    import SpeedSrc from './examples/speed.svelte?raw';
    import Stopped from './examples/stopped.svelte';
    import StoppedSrc from './examples/stopped.svelte?raw';
    import {
        changedResponseStreamProps,
        type ResponseStreamSettings,
        type ResponseStreamSource,
        type ResponseStreamSpeed,
        responseStreamCode,
        responseStreamDefaults
    } from './playground/playground';

    const meta = getComponentDocMeta('response-stream');

    const sourceOptions: {
        value: ResponseStreamSource;
        label: string;
    }[] = [
        {
            value: 'stream',
            label: 'Async stream'
        },
        {
            value: 'text',
            label: 'Complete text'
        }
    ];

    const speedOptions: {
        value: ResponseStreamSpeed;
        label: string;
    }[] = [
        {
            value: '5',
            label: '5'
        },
        {
            value: '10',
            label: '10'
        },
        {
            value: '20',
            label: '20'
        },
        {
            value: '50',
            label: '50'
        }
    ];

    let settings = $state<ResponseStreamSettings>({
        ...responseStreamDefaults
    });

    const heroCode = $derived(responseStreamCode(settings));
    const changed = $derived(changedResponseStreamProps(settings));
    const replayKey = $derived(`${settings.source}-${settings.speed}`);

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import { ResponseStream } from '@sivir-ui/svelte/components/response-stream';

    async function* modelResponse() {
        const response = await fetch('/api/chat', { method: 'POST' });
        const reader = response.body?.pipeThrough(new TextDecoderStream()).getReader();

        while (reader) {
            const { done, value } = await reader.read();
            if (done) {
                return;
            }
            yield value;
        }
    }
<\/script>

<ResponseStream textStream={modelResponse()} />`;

    const completeCode = `<script lang="ts">
    import { ResponseStream } from '@sivir-ui/svelte/components/response-stream';
<\/script>

<ResponseStream textStream="Draft saved." speed={70} />`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
</script>

{#snippet heroProps()}
    <PropGroup title="Reveal">
        <PropRow label="Source">
            <PropSegmented
                label="Source"
                size="sm"
                options={sourceOptions}
                bind:value={settings.source}
            />
        </PropRow>
        <PropRow label="Speed">
            <PropSegmented
                label="Speed"
                size="sm"
                options={speedOptions}
                bind:value={settings.speed}
            />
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
                Streamed text appears word by word instead of in network-sized chunks, and the
                newest words fade in at the end of the line. When chunks arrive faster than the
                reveal, it speeds up to keep pace with the model.
            </Typography.Text>
        </header>

        <section id="hero" class="scroll-mt-20">
            <ComponentPreview code={heroCode} props={heroProps} {changed} refreshable>
                {#key replayKey}
                    <Hero source={settings.source} speed={Number(settings.speed)} />
                {/key}
            </ComponentPreview>
        </section>
    </div>

    <DocsSection id="installation" title="Installation">
        <InstallCommand slug={meta.slug} />
    </DocsSection>

    <DocsSection id="usage" title="Usage">
        <DocsSubsection id="usage-live-responses" title="Live responses">
            <Typography.Text variant="supporting">
                Pass an async iterable of text chunks as
                <Typography.InlineCode>textStream</Typography.InlineCode>, or pass the cumulative
                string and set
                <Typography.InlineCode>streaming</Typography.InlineCode>
                until it is final. A soft bar shows until the first chunk arrives. Text that has
                already arrived keeps revealing after the stream ends, and
                <Typography.InlineCode>onComplete</Typography.InlineCode>
                fires when the last word appears. With reduced motion, text appears without the
                reveal.
            </Typography.Text>
            <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
        </DocsSubsection>

        <DocsSubsection id="usage-complete-responses" title="Complete responses">
            <Typography.Text variant="supporting">
                For a complete string, set
                <Typography.InlineCode>speed</Typography.InlineCode>
                from 1 (slowest) to 100 (fastest) to control the reveal pace. The default is 20.
            </Typography.Text>
            <CodeBlock code={completeCode} lang="svelte" copy="overlay" />
        </DocsSubsection>
    </DocsSection>

    <DocsSection id="examples" title="Examples">
        <DocsSubsection id="cumulative" title="Cumulative text">
            <Typography.Text variant="supporting">
                Pass the growing string with
                <Typography.InlineCode>streaming</Typography.InlineCode>
                set, and react in <Typography.InlineCode>onComplete</Typography.InlineCode> once the
                reveal catches up.
            </Typography.Text>
            <ComponentPreview code={CumulativeSrc} refreshable>
                <div class="w-full max-w-xl">
                    <Cumulative />
                </div>
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="code" title="Code">
            <Typography.Text variant="supporting">
                Set <Typography.InlineCode>as="code"</Typography.InlineCode> inside a
                <Typography.InlineCode>pre</Typography.InlineCode>
                to fade code in the same way. Line breaks and indentation are kept.
            </Typography.Text>
            <ComponentPreview code={CodeSrc} refreshable>
                <div class="w-full max-w-xl">
                    <Code />
                </div>
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="stopped" title="Stop and continue">
            <Typography.Text variant="supporting">
                Turn off <Typography.InlineCode>streaming</Typography.InlineCode> to stop early. The
                text stays as it is, and turning it back on with a longer string carries on from the
                same word.
            </Typography.Text>
            <ComponentPreview code={StoppedSrc} refreshable>
                <div class="w-full max-w-xl">
                    <Stopped />
                </div>
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="speed" title="Reveal speed">
            <Typography.Text variant="supporting">
                Compare a slow and a fast <Typography.InlineCode>speed</Typography.InlineCode> on
                the same complete string.
            </Typography.Text>
            <ComponentPreview code={SpeedSrc} refreshable>
                <div class="w-full max-w-2xl">
                    <Speed />
                </div>
            </ComponentPreview>
        </DocsSubsection>
    </DocsSection>
</div>
