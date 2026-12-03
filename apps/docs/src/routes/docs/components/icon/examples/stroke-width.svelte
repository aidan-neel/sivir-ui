<script lang="ts">
    import Notification01Icon from '@hugeicons/core-free-icons/Notification01Icon';
    import { Icon } from '@sivir-ui/svelte/components/icon';

    const strokes = [1, 1.5, 2];
</script>

<div class="flex items-end gap-6 text-foreground">
    {#each strokes as strokeWidth (strokeWidth)}
        <div class="flex flex-col items-center gap-2">
            <Icon icon={Notification01Icon} size={24} {strokeWidth} />
            <span class="text-xs tabular-nums text-foreground-muted">{strokeWidth}</span>
        </div>
    {/each}
</div>
