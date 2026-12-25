<script lang="ts">
    import { untrack } from 'svelte';
    import type { AgentChangedFile } from '.';
    import AgentFiles from './agent-files.svelte';
    import AgentText from './agent-text.svelte';

    let {
        answer,
        changedFiles,
        live
    }: {
        answer: string[];
        changedFiles: AgentChangedFile[];
        live: boolean;
    } = $props();

    let revealed = $state(untrack(() => (live ? 0 : Number.POSITIVE_INFINITY)));

    function reveal(index: number) {
        revealed = Math.max(revealed, index + 1);
    }
</script>

{#each answer as paragraph, index (index)}
    {#if index <= revealed}
        <AgentText
            text={paragraph}
            {live}
            streaming={live && index === answer.length - 1}
            onComplete={() => {
                reveal(index);
            }}
        />
    {/if}
{/each}

{#if changedFiles.length > 0 && revealed >= answer.length}
    <AgentFiles files={changedFiles} />
{/if}
