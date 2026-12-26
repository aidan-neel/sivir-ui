<script lang="ts">
    import * as Tool from '@sivir-ui/svelte/components/tool';
    import type { AgentCall } from '.';
    import AgentCallDetail from './agent-call-detail.svelte';
    import AgentCallIcon from './agent-call-icon.svelte';
    import { callVerb } from './labels';
    import { blockIn } from './motion';

    let { calls, working }: { calls: AgentCall[]; working: boolean } = $props();

    let choice = $state<{ id?: string }>();

    const latestResult = $derived(calls.filter(opensItself).at(-1)?.id);
    const selected = $derived.by(() => {
        if (choice) {
            return choice.id;
        }

        return working ? latestResult : undefined;
    });

    function outcome(call: AgentCall) {
        return call.status === 'running' && !working ? 'error' : call.status;
    }

    function opensItself(call: AgentCall) {
        if (call.status === 'running') {
            return false;
        }

        return Boolean(call.diff || (call.status === 'error' && call.output));
    }

    function choose(id: string | undefined) {
        choice = {
            id
        };
    }
</script>

<div in:blockIn>
    <Tool.Root running={working} value={selected} onValueChange={choose}>
        <Tool.Strip>
            {#each calls as call (call.id)}
                {@const state = outcome(call)}
                <Tool.Call
                    value={call.id}
                    action={callVerb(call.kind, state === 'running')}
                    target={call.target}
                    {state}
                >
                    {#snippet icon()}
                        <AgentCallIcon kind={call.kind} />
                    {/snippet}
                </Tool.Call>
            {/each}
            <Tool.Time />
        </Tool.Strip>
        {#each calls as call (call.id)}
            {#if outcome(call) !== 'running' && (call.diff || call.output)}
                <Tool.Detail value={call.id}>
                    <AgentCallDetail {call} />
                </Tool.Detail>
            {/if}
        {/each}
    </Tool.Root>
</div>
