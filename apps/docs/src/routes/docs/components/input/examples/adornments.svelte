<script lang="ts">
    import GitBranchIcon from '@hugeicons/core-free-icons/GitBranchIcon';
    import { Icon } from '@sivir-ui/svelte/components/icon';
    import { Input } from '@sivir-ui/svelte/components/input';
</script>

<div class="w-full max-w-xs">
    <Input label="Repository" placeholder="sivir-ui">
        {#snippet leading()}
            <Icon icon={GitBranchIcon} />
        {/snippet}
        {#snippet trailing()}
            <span>.git</span>
        {/snippet}
    </Input>
</div>
