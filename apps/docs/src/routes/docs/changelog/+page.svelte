<script lang="ts">
    import * as ToggleGroup from '@sivir-ui/svelte/components/toggle-group';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import Release from '#lib/components/docs/changelog/release.svelte';
    import type { PageProps } from './$types';

    let { data }: PageProps = $props();

    const ALL = 'all';
    const filters = [
        { type: 'breaking', label: 'Breaking', empty: 'No breaking changes' },
        { type: 'feature', label: 'New', empty: 'Nothing new' },
        { type: 'fix', label: 'Fixed', empty: 'No fixes' }
    ];

    let shown = $state(ALL);

    const filter = $derived(filters.find((candidate) => candidate.type === shown));
</script>

<svelte:head>
    <title>Sivir · Changelog</title>
    <meta name="description" content="What changed in each @sivir-ui/svelte release on npm." />
</svelte:head>

<div data-docs-page class="flex flex-col gap-12">
    <header class="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
        <Typography.H1 class="m-0">Changelog</Typography.H1>
        <div role="group" aria-label="Show changes">
            <ToggleGroup.Root
                type="single"
                bind:value={
                    () => shown,
                    (next) => {
                    shown = typeof next === 'string' ? next : ALL;
                }
                }
            >
                <ToggleGroup.Item value={ALL}>All</ToggleGroup.Item>
                {#each filters as option (option.type)}
                    <ToggleGroup.Item value={option.type}>{option.label}</ToggleGroup.Item>
                {/each}
            </ToggleGroup.Root>
        </div>
    </header>

    <div class="flex flex-col gap-16">
        {#each data.releases as release (release.id)}
            <Release {release} {filter} />
        {/each}
    </div>
</div>
