<script lang="ts">
    import * as Popover from '@sivir-ui/svelte/components/popover';
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ComposerContextTriggerProps } from '.';
    import { getComposerUsageContext } from './context.svelte';
    import { formatTokens } from './tokens';

    let {
        children,
        class: className,
        'aria-label': ariaLabel
    }: ComposerContextTriggerProps = $props();

    const usage = getComposerUsageContext();
    const label = $derived(
        usage.compacting
            ? 'Context, compacting'
            : `Context, ${formatTokens(usage.used)} of ${formatTokens(usage.limit)} used`
    );
    const fill = $derived(
        usage.compacting ? 30 : Math.min((usage.used / Math.max(usage.limit, 1)) * 100, 100)
    );
</script>

<Popover.Trigger
    variant="ghost"
    size="icon"
    aria-label={ariaLabel ?? label}
    data-ui="composer-context-trigger"
    class={cn(className, 'w-7 min-w-7 shrink-0 px-0')}
>
    {#if children}
        {@render children()}
    {:else}
        <svg
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            class={cn(
                usage.nearlyFull && !usage.compacting && 'text-warning!',
                usage.compacting && 'motion-safe:animate-spin',
                'size-4! stroke-current'
            )}
        >
            <circle cx="8" cy="8" r="6.75" stroke-width="2" class="opacity-20" />
            <circle
                cx="8"
                cy="8"
                r="6.75"
                stroke-width="2"
                stroke-linecap="round"
                pathLength="100"
                stroke-dasharray="{fill} 100"
                transform="rotate(-90 8 8)"
                class={cn(
                    fill <= 0 && 'opacity-0',
                    'transition-[stroke-dasharray] [transition-duration:var(--motion-duration-gauge)] ease-[var(--ease-out)] motion-reduce:transition-none'
                )}
            />
        </svg>
    {/if}
</Popover.Trigger>
