<script lang="ts">
    import Alert02Icon from '@hugeicons/core-free-icons/Alert02Icon';
    import Delete02Icon from '@hugeicons/core-free-icons/Delete02Icon';
    import { Button } from '@sivir-ui/svelte/components/button';
    import { Icon } from '@sivir-ui/svelte/components/icon';
</script>

<div class="flex items-center gap-4">
    <span class="inline-flex items-center gap-2 text-sm text-foreground">
        <Icon icon={Alert02Icon} size={16} role="img" aria-label="Warning" class="text-warning" />
        Disk almost full
    </span>
    <Button variant="outline" size="icon" aria-label="Delete file">
        <Icon icon={Delete02Icon} size={16} />
    </Button>
</div>
