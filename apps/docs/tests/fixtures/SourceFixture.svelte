<script lang="ts">
    import * as Source from '@sivir-ui/svelte/components/source';

    let {
        pages = ['one', 'two'],
        pager = true
    }: {
        pages?: string[];
        pager?: boolean;
    } = $props();
</script>

<Source.Root href={`https://example.com/${pages[0]}`} openDelay={0} closeDelay={0}>
    <Source.Claim>A dialog interrupts</Source.Claim>.
    <Source.Icon />
    <Source.Content>
        {#if pager}
            <Source.Pager />
        {/if}
        {#each pages as name (name)}
            <Source.Item href={`https://example.com/${name}`}>
                <Source.Label>example.com</Source.Label>
                <Source.Title>Page {name}</Source.Title>
                <Source.Quote>Passage from {name}</Source.Quote>
            </Source.Item>
        {/each}
    </Source.Content>
</Source.Root>
