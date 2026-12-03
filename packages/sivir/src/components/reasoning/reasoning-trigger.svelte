<script lang="ts">
    import ChevronDownIcon from '@hugeicons/core-free-icons/ChevronDownIcon';
    import { Button } from '@sivir-ui/svelte/components/button';
    import { Icon } from '@sivir-ui/svelte/components/icon';
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ReasoningTriggerProps } from '.';
    import { formatSeconds, getReasoningContext } from './context.svelte';
    import ReasoningLabel from './reasoning-label.svelte';

    let {
        status,
        summary,
        icon,
        children,
        class: className,
        ...rest
    }: ReasoningTriggerProps = $props();

    const reasoning = getReasoningContext();

    const settledLabel = $derived.by(() => {
        if (summary) {
            return summary;
        }
        if (reasoning.seconds < 1) {
            return 'Finished';
        }

        return `Worked for ${formatSeconds(reasoning.seconds)}`;
    });
    const label = $derived(reasoning.streaming ? (status ?? 'Thinking') : settledLabel);
    const showTimer = $derived(reasoning.streaming && reasoning.seconds >= 1);
    const triggerState = $derived({
        open: reasoning.open,
        streaming: reasoning.streaming,
        seconds: reasoning.seconds
    });
</script>

<Button
    {...rest}
    type="button"
    variant="quiet"
    data-ui="reasoning-trigger"
    aria-expanded={reasoning.open}
    aria-controls={`reasoning-${reasoning.id}`}
    onclick={() => (reasoning.open = !reasoning.open)}
    class={cn(
        className,
        "group relative flex h-auto min-h-7 max-w-full items-center justify-start rounded-none px-0 text-left leading-[var(--leading-body)] after:absolute after:-inset-1.5 after:content-['']"
    )}
>
    {#if children}
        {@render children(triggerState)}
    {:else}
        <span
            class="flex max-w-full min-w-0 items-center gap-2 whitespace-nowrap text-foreground-muted transition-colors [transition-duration:var(--motion-duration-hover)] group-hover:text-foreground"
        >
            {@render icon?.(triggerState)}
            <span class="flex min-w-0 items-center gap-1.5">
                <ReasoningLabel
                    text={label}
                    shimmer={reasoning.streaming}
                    class="font-[var(--font-weight-label)]"
                />
                <span
                    aria-hidden={!showTimer}
                    data-state={showTimer ? 'open' : 'closed'}
                    class="-ml-1.5 grid grid-cols-[0fr] opacity-0 transition-[grid-template-columns,margin-left,opacity] [transition-duration:var(--motion-duration-swap)] ease-[var(--ease-out)] data-[state=open]:ml-0 data-[state=open]:grid-cols-[1fr] data-[state=open]:opacity-100"
                >
                    <span class="min-w-0 overflow-hidden text-xs tabular-nums opacity-70">
                        {formatSeconds(reasoning.seconds)}
                    </span>
                </span>
                <Icon
                    icon={ChevronDownIcon}
                    aria-hidden="true"
                    class={cn(
                        'size-3.5 shrink-0 opacity-70 transition-transform [transition-duration:var(--motion-duration-panel)] ease-[var(--ease-out)]',
                        reasoning.open && 'rotate-180'
                    )}
                />
            </span>
        </span>
    {/if}
</Button>
