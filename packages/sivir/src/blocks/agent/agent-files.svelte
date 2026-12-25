<script lang="ts">
    import * as FileDiff from '@sivir-ui/svelte/components/file-diff';
    import type { AgentChangedFile } from '.';
    import { changedFilesLabel } from './labels';
    import { blockIn } from './motion';

    let { files }: { files: AgentChangedFile[] } = $props();

    const label = $derived(changedFilesLabel(files.length));
</script>

<section in:blockIn aria-label={label} class="flex flex-col gap-2 pt-1">
    <span class="text-xs text-foreground-muted">{label}</span>
    {#each files as { file, additions, deletions } (file)}
        <FileDiff.Root {file} {additions} {deletions}>
            <FileDiff.TopBar />
        </FileDiff.Root>
    {/each}
</section>
