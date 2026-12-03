<script lang="ts">
    import StarIcon from '@hugeicons/core-free-icons/StarIcon';
    import { Icon } from '@sivir-ui/svelte/components/icon';

    const sizes = [14, 16, 20, 24];
</script>

<div class="flex items-end gap-6 text-foreground">
    {#each sizes as size (size)}
        <div class="flex flex-col items-center gap-2">
            <Icon icon={StarIcon} {size} />
            <span class="text-xs tabular-nums text-foreground-muted">{size}</span>
        </div>
    {/each}
</div>
