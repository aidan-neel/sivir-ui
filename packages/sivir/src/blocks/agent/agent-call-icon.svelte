<script lang="ts">
    import FilePenLine from '@lucide/svelte/icons/file-pen-line';
    import FileText from '@lucide/svelte/icons/file-text';
    import Search from '@lucide/svelte/icons/search';
    import Terminal from '@lucide/svelte/icons/terminal';
    import type { AgentCallKind } from '.';

    let { kind }: { kind: AgentCallKind } = $props();
</script>

{#if kind === 'search'}
    <Search />
{:else if kind === 'read'}
    <FileText />
{:else if kind === 'edit'}
    <FilePenLine />
{:else}
    <Terminal />
{/if}
