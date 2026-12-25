<script lang="ts">
    import FilePenLine from '@lucide/svelte/icons/file-pen-line';
    import FileText from '@lucide/svelte/icons/file-text';
    import Search from '@lucide/svelte/icons/search';
    import Terminal from '@lucide/svelte/icons/terminal';
    import * as FileDiff from '@sivir-ui/svelte/components/file-diff';
    import { Spinner } from '@sivir-ui/svelte/components/spinner';
    import * as Tool from '@sivir-ui/svelte/components/tool';
    import { untrack } from 'svelte';
    import type { AgentCall } from '.';
    import { callVerb } from './labels';

    let { call, working }: { call: AgentCall; working: boolean } = $props();

    const outcome = $derived(call.status === 'running' && !working ? 'error' : call.status);
    const running = $derived(outcome === 'running');
    const hasDetail = $derived(!running && Boolean(call.diff || call.output));
    const opensItself = $derived(hasDetail && (outcome === 'error' || Boolean(call.diff)));

    let open = $state(untrack(() => opensItself));

    $effect(() => {
        if (opensItself) {
            open = true;
        }
    });
</script>

{#snippet icon()}
    {#if running}
        <Spinner size={14} aria-hidden="true" />
    {:else if call.kind === 'search'}
        <Search />
    {:else if call.kind === 'read'}
        <FileText />
    {:else if call.kind === 'edit'}
        <FilePenLine />
    {:else}
        <Terminal />
    {/if}
{/snippet}

{#snippet detail()}
    {#if call.diff}
        <FileDiff.Root file={call.target} lang={call.lang} diff={call.diff} />
    {/if}
    {#if call.output}
        <Tool.Output>
            <pre class="m-0 font-mono text-xs leading-5 whitespace-pre-wrap">{call.output}</pre>
        </Tool.Output>
    {/if}
{/snippet}

<Tool.Call
    action={callVerb(call.kind, running)}
    target={call.target}
    state={outcome}
    {icon}
    bind:open
    children={hasDetail ? detail : undefined}
/>
