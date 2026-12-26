<script lang="ts">
    import { themedSlide } from '@sivir-ui/svelte/transition';
    import { cn } from '@sivir-ui/svelte/utils';
    import { tick } from 'svelte';
    import type { ComposerMenuProps } from '.';
    import { getComposerContext, setComposerMenuContext } from './context.svelte';
    import { findTrigger, replaceRange } from './text';
    import { shelfSurface } from './variants';

    let {
        trigger = '@',
        filter = true,
        onQueryChange,
        children,
        class: className,
        'aria-label': ariaLabel = 'Suggestions',
        ...rest
    }: ComposerMenuProps = $props();

    const context = getComposerContext();
    const uid = $props.id();
    const id = `composer-menu-${uid}`;
    const optionSelector = '[role="option"]:not(:disabled)';
    const edgeGap = 8;

    let list = $state<HTMLElement>();
    let query = $state('');
    let activeId = $state<string>();
    let dismissedAt = $state<number>();
    let side = $state<'top' | 'bottom'>('top');
    let room = $state<number>();

    const match = $derived(
        context.caret === undefined || context.disabled || context.status === 'submitting'
            ? undefined
            : findTrigger(context.value, context.caret, trigger)
    );
    const open = $derived(match !== undefined && match.start !== dismissedAt);

    function options() {
        return Array.from(list?.querySelectorAll<HTMLElement>(optionSelector) ?? []);
    }

    function setActive(option: HTMLElement | undefined) {
        activeId = option?.id;
        if (!list || !option) {
            return;
        }
        if (option === options()[0]) {
            list.scrollTop = 0;
            return;
        }

        const listRect = list.getBoundingClientRect();
        const optionRect = option.getBoundingClientRect();
        const above = optionRect.top - listRect.top;
        const below = optionRect.bottom - listRect.bottom;

        if (above < 0) {
            list.scrollTop += above;
        } else if (below > 0) {
            list.scrollTop += below;
        }
    }

    function sync() {
        const available = options();
        const current = available.find((option) => {
            return option.id === activeId;
        });

        if (!current) {
            setActive(available[0]);
        }
    }

    function move(step: number) {
        const available = options();
        const current = available.findIndex((option) => {
            return option.id === activeId;
        });

        setActive(available.at((current + step + available.length) % available.length));
    }

    function handleKey(event: KeyboardEvent) {
        const available = options();

        if (!open || available.length === 0) {
            return false;
        }

        if (event.key === 'ArrowDown') {
            move(1);
            return true;
        }
        if (event.key === 'ArrowUp') {
            move(-1);
            return true;
        }
        if (event.key === 'Escape') {
            dismissedAt = match?.start;
            return true;
        }
        if ((event.key === 'Enter' || event.key === 'Tab') && !event.shiftKey) {
            const active = available.find((option) => {
                return option.id === activeId;
            });

            (active ?? available[0]).click();
            return true;
        }

        return false;
    }

    function select(value: string, insert: boolean) {
        if (!match || !context.input) {
            return;
        }

        const { start, end } = match;
        const followedBySpace = context.value[end] === ' ';

        if (insert) {
            replaceRange(
                context.input,
                start,
                followedBySpace ? end + 1 : end,
                `${trigger}${value} `
            );
        } else {
            replaceRange(context.input, start, end, '');
        }
    }

    function clippedBounds(node: HTMLElement) {
        let top = 0;
        let bottom = window.innerHeight;

        for (let parent = node.parentElement; parent; parent = parent.parentElement) {
            if (parent === document.body || getComputedStyle(parent).overflowY === 'visible') {
                continue;
            }

            const rect = parent.getBoundingClientRect();
            top = Math.max(top, rect.top);
            bottom = Math.min(bottom, rect.bottom);
        }

        return {
            top,
            bottom
        };
    }

    function place(node: HTMLElement) {
        const card = context.card?.getBoundingClientRect();

        if (!card || !context.card) {
            return;
        }

        const bounds = clippedBounds(context.card);
        const above = card.top - bounds.top - edgeGap;
        const below = bounds.bottom - card.bottom - edgeGap;

        side = node.scrollHeight > above && below > above ? 'bottom' : 'top';
        room = Math.max(0, side === 'top' ? above : below);
    }

    const controller = {
        id,
        get activeId() {
            return activeId;
        },
        handleKey
    };

    setComposerMenuContext({
        get query() {
            return query;
        },
        get filter() {
            return filter;
        },
        get activeId() {
            return activeId;
        },
        set activeId(next: string | undefined) {
            activeId = next;
        },
        sync,
        select
    });

    $effect.pre(() => {
        if (match) {
            query = match.query;
        } else {
            dismissedAt = undefined;
        }
    });

    $effect(() => {
        if (!open) {
            return;
        }

        const typed = query;

        onQueryChange?.(typed);
        tick().then(() => {
            setActive(options()[0]);
        });
    });

    $effect(() => {
        if (!open) {
            return;
        }

        context.menu = controller;

        return () => {
            activeId = undefined;
            if (context.menu === controller) {
                context.menu = undefined;
            }
        };
    });
</script>

<div data-ui="composer-menu-anchor" class="relative z-[5] h-0">
    {#if open}
        <div
            {...rest}
            bind:this={list}
            {@attach place}
            transition:themedSlide={{ durationVar: '--motion-duration-panel-out' }}
            {id}
            data-ui="composer-menu"
            data-side={side}
            role="listbox"
            aria-label={ariaLabel}
            style:max-height={room === undefined ? undefined : `min(16rem, ${room}px)`}
            style:top={side === 'bottom'
                ? `calc(${context.card?.offsetHeight ?? 0}px - var(--border-size))`
                : undefined}
            class={cn(
                className,
                shelfSurface({ side }),
                'absolute inset-x-4 overflow-y-auto overscroll-contain not-has-[[role=option]]:hidden',
                side === 'top' && 'bottom-[calc(var(--border-size)*-1)]'
            )}
        >
            {@render children?.()}
        </div>
    {/if}
</div>
