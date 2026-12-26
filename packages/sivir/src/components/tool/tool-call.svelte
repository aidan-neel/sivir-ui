<script lang="ts">
    import { Spinner } from '@sivir-ui/svelte/components/spinner';
    import { getCssDuration } from '@sivir-ui/svelte/transition';
    import { cn } from '@sivir-ui/svelte/utils';
    import { onDestroy } from 'svelte';
    import { cubicOut } from 'svelte/easing';
    import type { TransitionConfig } from 'svelte/transition';
    import { hideTooltip, showTooltip } from '../tooltip/shared-tooltip';
    import type { ToolCallProps } from '.';
    import { getToolContext } from './context.svelte';

    let {
        value,
        action,
        target,
        state: status = 'complete',
        count,
        icon,
        children,
        class: className,
        ...rest
    }: ToolCallProps = $props();

    const uid = $props.id();
    const tool = getToolContext();
    let button = $state<HTMLButtonElement>();

    const key = $derived(value ?? uid);
    const selected = $derived(tool.value === key);
    const expandable = $derived(tool.hasDetail(key));
    const wide = $derived(selected || status !== 'complete');
    const interactive = $derived(expandable || status === 'complete');
    const name = $derived(target ? `${action} ${target}` : action);

    const tone = $derived.by(() => {
        if (status === 'error') {
            return 'bg-error-soft text-error';
        }
        if (selected || status === 'approval') {
            return 'bg-foreground/[0.1] text-foreground';
        }
        if (status === 'running') {
            return 'bg-foreground/[0.06] text-foreground';
        }

        return 'bg-foreground/[0.06] text-foreground-muted hover:bg-foreground/[0.1] hover:text-foreground';
    });

    const stateText = $derived.by(() => {
        if (status === 'error') {
            return ', failed';
        }
        if (status === 'approval') {
            return ', needs approval';
        }

        return '';
    });

    function enter(node: Element): TransitionConfig {
        const { width, height } = node.getBoundingClientRect();

        return {
            duration: getCssDuration(node, '--motion-duration-panel', 180),
            easing: cubicOut,
            css: (t) => {
                return `opacity: ${t}; max-width: ${height + (width - height) * t}px;`;
            }
        };
    }

    function showName() {
        if (button && !wide) {
            showTooltip(button, name, 'bottom');
        }
    }

    function showNameOnFocus() {
        if (button?.matches(':focus-visible')) {
            showName();
        }
    }

    function hideName() {
        hideTooltip(button ?? null);
    }

    function toggle() {
        if (!interactive) {
            return;
        }
        hideTooltip(button ?? null, 0);
        tool.toggle(key);
    }

    onDestroy(() => {
        hideTooltip(button ?? null, 0);
    });
</script>

<li
    {...rest}
    in:enter
    data-ui="tool-call"
    data-state={status}
    data-selected={selected}
    aria-busy={status === 'running'}
    class={cn(className, 'flex min-w-0 max-w-full')}
>
    <button
        bind:this={button}
        type="button"
        id={tool.callId(key)}
        aria-expanded={interactive ? selected : undefined}
        aria-controls={expandable ? tool.detailId(key) : undefined}
        aria-disabled={!interactive || undefined}
        onclick={toggle}
        onmouseenter={showName}
        onmouseleave={hideName}
        onfocus={showNameOnFocus}
        onblur={hideName}
        class={cn(
            'flex h-8 min-w-0 max-w-full items-center rounded-[var(--radius-md)] px-2 text-left leading-none whitespace-nowrap outline-none transition-[background-color,color] [transition-duration:var(--motion-duration-hover)] motion-reduce:transition-none focus-visible:shadow-[var(--focus-ring)]',
            interactive ? 'cursor-pointer' : 'cursor-default',
            tone
        )}
    >
        <span
            aria-hidden="true"
            class="grid size-4 shrink-0 place-items-center [&>*]:[grid-area:1/1] [&_svg]:size-4"
        >
            {#if status === 'running'}
                <Spinner size={14} aria-hidden="true" />
            {:else}
                <span
                    class="grid place-items-center transition-[opacity,scale,filter] [transition-duration:var(--motion-duration-swap)] ease-[var(--ease-out)] starting:scale-[var(--motion-swap-scale)] starting:opacity-0 starting:blur-[var(--motion-swap-blur)] motion-reduce:transition-none"
                >
                    {#if icon}
                        {@render icon()}
                    {:else}
                        <span class="size-1.5 rounded-full bg-current"></span>
                    {/if}
                </span>
            {/if}
        </span>
        {#if count && count > 1}
            <span
                aria-hidden="true"
                data-ui="tool-call-count"
                data-open={!wide}
                class="grid shrink-0 grid-cols-[0fr] opacity-0 transition-[grid-template-columns,opacity] [transition-duration:var(--motion-duration-panel)] ease-[var(--ease-out)] motion-reduce:transition-none data-[open=true]:grid-cols-[1fr] data-[open=true]:opacity-100"
            >
                <span class="min-w-0 overflow-hidden">
                    <span class="block ps-1.5 text-label leading-label tabular-nums">{count}</span>
                </span>
            </span>
        {/if}
        <span
            data-ui="tool-call-label"
            data-open={wide}
            class="grid min-w-0 grid-cols-[minmax(0,0fr)] opacity-0 transition-[grid-template-columns,opacity] [transition-duration:var(--motion-duration-panel)] ease-[var(--ease-out)] motion-reduce:transition-none data-[open=true]:grid-cols-[minmax(0,1fr)] data-[open=true]:opacity-100"
        >
            <span class="min-w-0 overflow-hidden">
                <span
                    class="flex min-w-0 items-baseline gap-2 ps-1.5 pe-1 text-label leading-label"
                >
                    <span class="shrink-0 [font-weight:var(--font-weight-label)]">{action}</span>
                    {#if target}
                        <span
                            class={cn(
                                'min-w-0 overflow-hidden font-mono text-xs leading-label whitespace-nowrap transition-[text-overflow] duration-0 [transition-behavior:allow-discrete]',
                                wide
                                    ? 'text-ellipsis starting:text-clip [transition-delay:var(--motion-duration-panel)]'
                                    : 'text-clip',
                                status !== 'error' && 'text-foreground-muted'
                            )}
                            >{target}</span
                        >
                    {/if}
                    {#if children}
                        <span class="flex shrink-0 items-center gap-1 text-xs tabular-nums">
                            {@render children()}
                        </span>
                    {/if}
                    {#if stateText}
                        <span class="sr-only">{stateText}</span>
                    {/if}
                </span>
            </span>
        </span>
    </button>
</li>
