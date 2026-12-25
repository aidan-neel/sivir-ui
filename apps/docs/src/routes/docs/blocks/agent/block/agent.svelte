<script lang="ts">
    import FilePenLine from '@lucide/svelte/icons/file-pen-line';
    import FileText from '@lucide/svelte/icons/file-text';
    import Search from '@lucide/svelte/icons/search';
    import Terminal from '@lucide/svelte/icons/terminal';
    import * as FileDiff from '@sivir-ui/svelte/components/file-diff';
    import * as Message from '@sivir-ui/svelte/components/message';
    import * as Reasoning from '@sivir-ui/svelte/components/reasoning';
    import { ResponseStream } from '@sivir-ui/svelte/components/response-stream';
    import * as Tool from '@sivir-ui/svelte/components/tool';
    import { getCssDuration, themedSlide } from '@sivir-ui/svelte/transition';
    import { onDestroy } from 'svelte';
    import { cubicOut } from 'svelte/easing';
    import type { TransitionConfig } from 'svelte/transition';
    import { type AgentCall, answer, calls, changedFiles, question, thought } from './agent-script';

    type Stage = 'thinking' | 'working' | 'answering' | 'done';

    let stage = $state<Stage>('thinking');
    let thinkingOpen = $state(true);
    let started = $state(0);
    let finished = $state(0);
    let answerIndex = $state(-1);
    let answerDone = $state(0);
    let selected = $state<string>();

    const timers = new Set<ReturnType<typeof setTimeout>>();

    const changedLabel = $derived(
        changedFiles.length === 1 ? '1 file changed' : `${changedFiles.length} files changed`
    );

    function blockIn(node: Element): TransitionConfig {
        const duration = getCssDuration(node, '--motion-duration-panel', 180) * 2;
        const slide = themedSlide(node, {
            durationVar: '--motion-duration-panel'
        });

        return {
            duration,
            easing: cubicOut,
            css: (t, u) => {
                const geometry = slide.css?.(t, u) ?? '';

                return `${geometry} opacity: ${t}; filter: blur(${u * 3}px); transform: translateY(${u * 4}px);`;
            }
        };
    }

    function callState(call: AgentCall, index: number) {
        if (index >= finished) {
            return 'running';
        }
        if (call.failed) {
            return 'error';
        }

        return 'complete';
    }

    function later(delay: number, run: () => void) {
        const timer = setTimeout(() => {
            timers.delete(timer);
            run();
        }, delay);

        timers.add(timer);
    }

    function runNext() {
        if (started > finished) {
            const done = calls[finished];

            finished += 1;

            if (done.open) {
                selected = done.id;
            }
        }

        if (started === calls.length) {
            later(600, () => {
                stage = 'answering';
                selected = undefined;
                later(300, () => {
                    answerIndex = 0;
                });
            });

            return;
        }

        started += 1;
        later(calls[started - 1].ms, runNext);
    }

    function finishThought() {
        later(500, () => {
            stage = 'working';
            thinkingOpen = false;
            later(250, runNext);
        });
    }

    function finishParagraph() {
        answerDone += 1;

        if (answerDone === answer.length) {
            later(250, () => {
                stage = 'done';
            });

            return;
        }

        later(200, () => {
            answerIndex += 1;
        });
    }

    onDestroy(() => {
        for (const timer of timers) {
            clearTimeout(timer);
        }
    });
</script>

{#snippet avatar()}
    <img src="/avatars/ada.svg" alt="" />
{/snippet}

{#snippet callIcon(call: AgentCall)}
    {#if call.kind === 'search'}
        <Search />
    {:else if call.kind === 'read'}
        <FileText />
    {:else if call.kind === 'edit'}
        <FilePenLine />
    {:else}
        <Terminal />
    {/if}
{/snippet}

<div class="flex w-full flex-col gap-8">
    <Message.Root from="user">
        <Message.Content>{question}</Message.Content>
    </Message.Root>

    <Message.Root from="assistant" status={stage === 'done' ? 'idle' : 'streaming'}>
        <Message.Content class="flex flex-col gap-3">
            <Reasoning.Root streaming={stage === 'thinking'} bind:open={thinkingOpen}>
                <Reasoning.Trigger />
                <Reasoning.Content>
                    <ResponseStream
                        as="p"
                        class="m-0 text-foreground-muted"
                        textStream={thought}
                        speed={30}
                        onComplete={finishThought}
                    />
                </Reasoning.Content>
            </Reasoning.Root>

            {#if started > 0}
                <div in:blockIn>
                    <Tool.Root running={stage === 'working'} bind:value={selected}>
                        <Tool.Strip>
                            {#each calls.slice(0, started) as call, index (call.id)}
                                {@const state = callState(call, index)}
                                <Tool.Call
                                    value={call.id}
                                    action={state === 'running' ? call.liveAction : call.doneAction}
                                    target={call.target}
                                    {state}
                                >
                                    {#snippet icon()}
                                        {@render callIcon(call)}
                                    {/snippet}
                                </Tool.Call>
                            {/each}
                            <Tool.Time />
                        </Tool.Strip>
                        {#each calls.slice(0, finished) as call (call.id)}
                            {#if call.diff}
                                <Tool.Detail value={call.id}>
                                    <FileDiff.Root lang="ts">
                                        <FileDiff.Content>
                                            {#each call.diff as line, index (index)}
                                                <FileDiff.Row
                                                    type={line.type}
                                                    oldLine={line.oldLineNumber}
                                                    newLine={line.newLineNumber}
                                                    code={line.content}
                                                />
                                            {/each}
                                        </FileDiff.Content>
                                    </FileDiff.Root>
                                </Tool.Detail>
                            {:else if call.output}
                                <Tool.Detail value={call.id}>
                                    <Tool.Output>
                                        <pre
                                            class="m-0 font-mono text-xs leading-5 whitespace-pre-wrap"
                                        >{call.output}</pre>
                                    </Tool.Output>
                                </Tool.Detail>
                            {/if}
                        {/each}
                    </Tool.Root>
                </div>
            {/if}

            {#each answer as paragraph, index (paragraph)}
                {#if answerIndex >= index}
                    <ResponseStream
                        as="p"
                        class="m-0 font-normal"
                        textStream={paragraph}
                        speed={70}
                        onComplete={finishParagraph}
                    />
                {/if}
            {/each}

            {#if stage === 'done'}
                <section in:blockIn aria-label={changedLabel} class="flex flex-col gap-2 pt-1">
                    <span class="text-xs text-foreground-muted">{changedLabel}</span>
                    {#each changedFiles as changed (changed.file)}
                        <FileDiff.Root
                            file={changed.file}
                            additions={changed.additions}
                            deletions={changed.deletions}
                        >
                            <FileDiff.TopBar />
                        </FileDiff.Root>
                    {/each}
                </section>
            {/if}
        </Message.Content>
        {#if stage === 'answering' || stage === 'done'}
            <Message.Signature name="Ada" {avatar} />
        {/if}
    </Message.Root>
</div>
