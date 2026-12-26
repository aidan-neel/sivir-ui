<script lang="ts">
    import type { PageProps } from './$types';
    import AgentDemo from './agent-demo.svelte';
    import LoginDemo from './login-demo.svelte';
    import ThreadDemo from './thread-demo.svelte';

    const { data }: PageProps = $props();
</script>

<svelte:head>
    <title>Sivir · {data.block.title} preview</title>
    <meta name="robots" content="noindex" />
</svelte:head>

{#if data.block.slug === 'thread'}
    <ThreadDemo still={data.still} />
{:else if data.block.slug === 'agent'}
    <AgentDemo still={data.still} />
{:else}
    <LoginDemo />
{/if}
