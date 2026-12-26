<script lang="ts">
    import * as FileDiff from '@sivir-ui/svelte/components/file-diff';
    import * as Tool from '@sivir-ui/svelte/components/tool';
    import type { AgentCall } from '.';

    let { call }: { call: AgentCall } = $props();
</script>

{#if call.diff}
    <FileDiff.Root lang={call.lang}>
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
{/if}
{#if call.output}
    <Tool.Output>
        <pre class="m-0 font-mono text-xs leading-5 whitespace-pre-wrap">{call.output}</pre>
    </Tool.Output>
{/if}
