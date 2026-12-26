<script lang="ts">
    import ChevronDown from '@lucide/svelte/icons/chevron-down';
    import { RollingText } from '@sivir-ui/svelte/components/_internal/rolling-text';
    import { Button } from '@sivir-ui/svelte/components/button';
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ReasoningTriggerProps } from '.';
    import { formatSeconds, getReasoningContext } from './context.svelte';

    let {
        name,
        avatar,
        status,
        summary,
        icon,
        action,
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
            return reasoning.stopped ? 'Stopped' : 'Thought for a moment';
        }

        const time = formatSeconds(reasoning.seconds);

        return reasoning.stopped ? `Stopped after ${time}` : `Thought for ${time}`;
    });
    const label = $derived(reasoning.streaming ? (status ?? 'Thinking') : settledLabel);
    const showTimer = $derived(reasoning.streaming && reasoning.seconds >= 1);
    const quietChevron = $derived(reasoning.streaming && !reasoning.open);
    const triggerState = $derived({
        open: reasoning.open,
        streaming: reasoning.streaming,
        stopped: reasoning.stopped,
        seconds: reasoning.seconds
    });
</script>

<div data-ui="reasoning-header" class="flex min-h-8 w-full min-w-0 items-center gap-3">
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
            "group relative flex h-auto min-h-8 min-w-0 max-w-full shrink items-center -mx-1 justify-start rounded-[var(--radius-sm)] px-1 text-left leading-[var(--leading-body)] after:absolute after:-inset-x-0.5 after:inset-y-0 after:content-['']"
        )}
    >
        {#if children}
            {@render children(triggerState)}
        {:else}
            <span class="flex min-w-0 max-w-full items-center gap-2.5 whitespace-nowrap">
                {#if avatar}
                    <span
                        data-ui="reasoning-avatar"
                        class="flex size-6 shrink-0 items-center justify-center *:size-full"
                    >
                        {@render avatar()}
                    </span>
                {/if}
                {#if name}
                    <span class="min-w-0 max-w-[40%] shrink-0 truncate font-label text-foreground">
                        {name}
                    </span>
                {/if}
                <span
                    class="flex min-w-0 items-center gap-2 text-foreground-muted transition-colors [font-weight:var(--font-weight-body)] [transition-duration:var(--motion-duration-hover)] group-hover:text-foreground"
                >
                    {@render icon?.(triggerState)}
                    <RollingText text={label} />
                    <ChevronDown
                        aria-hidden="true"
                        class={cn(
                            quietChevron &&
                                '[@media(hover:hover)]:opacity-0 group-hover:opacity-70 group-focus-visible:opacity-70',
                            reasoning.open && 'rotate-180',
                            'size-3.5 shrink-0 opacity-70 transition-[rotate,opacity] [transition-duration:var(--motion-duration-panel)] ease-[var(--ease-out)] motion-reduce:transition-none'
                        )}
                    />
                </span>
            </span>
        {/if}
    </Button>
    {#if reasoning.streaming}
        <span
            data-ui="reasoning-time"
            data-state={showTimer ? 'open' : 'closed'}
            aria-hidden={!showTimer}
            class="ms-auto shrink-0 text-[length:var(--font-size-label)] tabular-nums text-foreground-muted opacity-0 transition-opacity [transition-duration:var(--motion-duration-swap)] data-[state=open]:opacity-100"
        >
            {formatSeconds(reasoning.seconds)}
        </span>
    {:else if action}
        <div class="ms-auto flex shrink-0 items-center gap-1">
            {@render action(triggerState)}
        </div>
    {/if}
</div>
