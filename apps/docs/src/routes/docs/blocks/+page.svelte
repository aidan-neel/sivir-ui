<script lang="ts">
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { blocks } from '#lib/blocks.js';
    import BlockCard from '#lib/components/docs/block-card.svelte';
</script>

<svelte:head>
    <title>Sivir · Blocks</title>
    <meta
        name="description"
        content="Screens and sections built from Sivir components. Add one with the CLI, then edit the source."
    />
</svelte:head>

<div data-docs-page class="flex flex-col gap-10">
    <header>
        <Typography.H1 class="m-0">Blocks</Typography.H1>
        <Typography.Text variant="lead" class="mt-2 max-w-[60ch]">
            Screens and sections built from Sivir components. Add one with the CLI, then edit the
            source.
        </Typography.Text>
    </header>

    <ul class="m-0 grid list-none gap-x-5 gap-y-10 p-0 sm:grid-cols-2">
        {#each blocks as block (block.slug)}
            <li>
                <BlockCard {block} />
            </li>
        {/each}
    </ul>
</div>
