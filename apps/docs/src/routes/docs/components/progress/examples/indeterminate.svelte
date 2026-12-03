<script lang="ts">
    import LoaderIcon from '@hugeicons/core-free-icons/LoaderIcon';
    import { Icon } from '@sivir-ui/svelte/components/icon';
    import { Progress } from '@sivir-ui/svelte/components/progress';
</script>

<div class="flex w-full max-w-md flex-col gap-3">
    <div class="flex items-center gap-2">
        <Icon icon={LoaderIcon} size={16} class="animate-spin text-foreground-muted" />
        <p class="m-0 text-sm">Querying data warehouse…</p>
    </div>
    <Progress indeterminate />
</div>
