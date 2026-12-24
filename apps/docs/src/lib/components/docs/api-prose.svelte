<script lang="ts">
    import { inlineCodeClasses } from '@sivir-ui/svelte/components/typography/variants';

    let { text }: { text: string } = $props();

    const segments = $derived(text.split(/`([^`]+)`/));
</script>

{#each segments as segment, index (index)}
    {#if index % 2}
        <code class={inlineCodeClasses}>{segment}</code>
    {:else}
        {segment}
    {/if}
{/each}
