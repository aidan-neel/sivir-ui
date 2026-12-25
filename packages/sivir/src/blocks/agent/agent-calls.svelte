<script lang="ts">
    import * as Tool from '@sivir-ui/svelte/components/tool';
    import type { AgentCall } from '.';
    import AgentCallRow from './agent-call.svelte';
    import { liveStatus, runSummary } from './labels';
    import { blockIn } from './motion';

    let { calls, working }: { calls: AgentCall[]; working: boolean } = $props();
</script>

<div in:blockIn>
    <Tool.Root running={working}>
        <Tool.Trigger status={liveStatus(calls)} summary={runSummary(calls)} />
        <Tool.Content>
            {#each calls as call (call.id)}
                <AgentCallRow {call} {working} />
            {/each}
        </Tool.Content>
    </Tool.Root>
</div>
