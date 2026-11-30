<script lang="ts">
    import * as Popover from '@sivir-ui/svelte/components/popover';

    const placements: Popover.Placement[] = ['top', 'right', 'bottom', 'left'];
</script>

<div class="flex flex-wrap justify-center gap-4">
    {#each placements as placement (placement)}
        <Popover.Root {placement}>
            <Popover.Trigger size="md" variant="outline">{placement}</Popover.Trigger>
            <Popover.Content class="w-48" aria-label={`Anchored to ${placement}`}>
                <p class="m-0 text-sm text-foreground-muted">Anchored to {placement}</p>
            </Popover.Content>
        </Popover.Root>
    {/each}
</div>
