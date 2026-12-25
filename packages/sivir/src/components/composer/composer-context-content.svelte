<script lang="ts">
    import * as Popover from '@sivir-ui/svelte/components/popover';
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ComposerContextContentProps } from '.';
    import Bar from './composer-context-bar.svelte';
    import Compact from './composer-context-compact.svelte';
    import Legend from './composer-context-legend.svelte';
    import Status from './composer-context-status.svelte';
    import Total from './composer-context-total.svelte';

    let { children, class: className }: ComposerContextContentProps = $props();
</script>

<Popover.Content class={cn(className, 'w-80')} surfaceClass="flex flex-col p-4">
    {#if children}
        {@render children()}
    {:else}
        <div class="flex items-baseline justify-between gap-4">
            <Popover.Title class="[font-size:var(--font-size-body)]">Context</Popover.Title>
            <Total />
        </div>
        <Bar class="mt-3" />
        <Legend class="mt-4" />
        <div class="mt-4 flex min-h-8 items-center justify-between gap-4">
            <Status />
            <Compact>Compact now</Compact>
        </div>
    {/if}
</Popover.Content>
