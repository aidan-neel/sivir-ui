<script lang="ts">
    import GitBranch from '@lucide/svelte/icons/git-branch';
    import { Input } from '@sivir-ui/svelte/components/input';
</script>

<Input label="Repository" placeholder="sivir-ui">
    {#snippet leading()}
        <GitBranch />
    {/snippet}
    {#snippet trailing()}
        <span>.git</span>
    {/snippet}
</Input>
