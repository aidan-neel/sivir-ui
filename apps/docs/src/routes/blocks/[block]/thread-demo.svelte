<script lang="ts">
    import {
        Thread,
        type ThreadPart,
        type ThreadStatus,
        type ThreadStep
    } from '@sivir-ui/svelte/blocks/thread';
    import { onMount, untrack } from 'svelte';
    import { type Playback, play } from '#lib/block-playback.js';
    import DemoTranscript from './demo-transcript.svelte';
    import * as script from './thread-script';

    let { still }: { still: boolean } = $props();

    const settled = untrack(() => still);

    let status = $state<ThreadStatus>(settled ? 'complete' : 'thinking');
    let steps = $state<ThreadStep[]>(settled ? script.steps : []);
    let answer = $state<ThreadPart[][]>(settled ? script.answer : []);

    async function streamStep(next: ThreadStep, { wait, type }: Playback) {
        if (next.kind === 'search') {
            steps.push({ ...next, sources: [], status: 'active' });
            await wait(1200);

            const step = steps[steps.length - 1];
            for (const source of next.sources) {
                if (step.kind === 'search') {
                    step.sources.push(source);
                }
                await wait(1000);
            }
        } else {
            steps.push({ ...next, text: '', status: 'active' });

            const step = steps[steps.length - 1];
            await type(next.text, (chunk) => {
                if (step.kind === 'thought') {
                    step.text += chunk;
                }
            });
        }

        steps[steps.length - 1].status = 'complete';
        await wait(400);
    }

    async function stream(playback: Playback) {
        await playback.wait(700);
        for (const step of script.steps) {
            await streamStep(step, playback);
        }

        status = 'answering';
        for (const [index, paragraph] of script.answer.entries()) {
            answer.push([]);
            for (const part of paragraph) {
                answer[index].push({ ...part, text: '' });

                const current = answer[index][answer[index].length - 1];
                await playback.type(part.text, (chunk) => {
                    current.text += chunk;
                });
            }
        }
        status = 'complete';
    }

    onMount(() => {
        if (!settled) {
            return play(stream);
        }
    });
</script>

{#snippet avatar()}
    <img src="/avatars/ada.svg" alt="" />
{/snippet}

<DemoTranscript follow={!settled}>
    <Thread
        question={script.question}
        name="Ada"
        {avatar}
        {steps}
        {answer}
        {status}
        duration={settled ? script.duration : undefined}
    />
</DemoTranscript>
