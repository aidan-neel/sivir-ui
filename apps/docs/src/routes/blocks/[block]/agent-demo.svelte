<script lang="ts">
    import {
        Agent,
        type AgentCall,
        type AgentCallKind,
        type AgentStatus
    } from '@sivir-ui/svelte/blocks/agent';
    import { onMount, untrack } from 'svelte';
    import { type Playback, play } from '#lib/block-playback.js';
    import * as script from './agent-script';
    import DemoTranscript from './demo-transcript.svelte';

    let { still }: { still: boolean } = $props();

    const settled = untrack(() => still);
    const callTimes: Record<AgentCallKind, number> = {
        search: 900,
        read: 800,
        edit: 1000,
        run: 1500
    };

    let status = $state<AgentStatus>(settled ? 'complete' : 'thinking');
    let thought = $state(settled ? script.thought : '');
    let calls = $state<AgentCall[]>(settled ? script.calls : []);
    let answer = $state<string[]>(settled ? script.answer : []);

    async function stream({ wait, type }: Playback) {
        await wait(500);
        await type(script.thought, (chunk) => {
            thought += chunk;
        });
        await wait(700);

        status = 'working';
        for (const [index, { id, kind, target, ...result }] of script.calls.entries()) {
            calls.push({ id, kind, target, status: 'running' });
            await wait(callTimes[kind]);
            Object.assign(calls[index], result);
        }
        await wait(600);

        status = 'answering';
        for (const [index, paragraph] of script.answer.entries()) {
            answer.push('');
            await type(paragraph, (chunk) => {
                answer[index] += chunk;
            });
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
    <Agent
        request={script.request}
        name="Ada"
        {avatar}
        {thought}
        {calls}
        {answer}
        changedFiles={script.changedFiles}
        {status}
        thoughtDuration={settled ? script.thoughtDuration : undefined}
    />
</DemoTranscript>
