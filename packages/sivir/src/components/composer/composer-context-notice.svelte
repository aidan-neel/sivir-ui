<script lang="ts">
    import LoaderCircle from '@lucide/svelte/icons/loader-circle';
    import { untrack } from 'svelte';
    import Compact from './composer-context-compact.svelte';
    import { type ComposerUsageController, setComposerUsageContext } from './context.svelte';
    import { formatTokens } from './tokens';

    let { usage }: { usage: ComposerUsageController } = $props();

    setComposerUsageContext(untrack(() => usage));
</script>

<div data-ui="composer-context-notice" class="me-2 flex shrink-0 items-center gap-2 tabular-nums">
    {#if usage.compacting}
        <LoaderCircle size={14} aria-hidden="true" class="motion-safe:animate-spin" />
        Compacting
    {:else}
        <span class="text-warning">{formatTokens(usage.limit - usage.used)} left</span>
        <Compact class="h-7" />
    {/if}
</div>
