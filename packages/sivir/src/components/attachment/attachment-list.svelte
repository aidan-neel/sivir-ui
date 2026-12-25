<script lang="ts">
    import { getCssDuration, panelIn, panelOut } from '@sivir-ui/svelte/transition';
    import { cn } from '@sivir-ui/svelte/utils';
    import { tick, untrack } from 'svelte';
    import type { AnimationConfig } from 'svelte/animate';
    import { cubicOut } from 'svelte/easing';
    import type { TransitionConfig } from 'svelte/transition';
    import type { AttachmentListProps } from '.';
    import Drop from './attachment-drop.svelte';
    import Item from './attachment-item.svelte';
    import { findAttachmentContext, setAttachmentListContext } from './context.svelte';

    type Box = {
        height: number;
        paddingTop: string;
        paddingBottom: string;
        marginTop: string;
        marginBottom: string;
    };

    type Rects = {
        from: DOMRect;
        to: DOMRect;
    };

    type Placement = {
        left: number;
        top: number;
        width: number;
        height: number;
    };

    let {
        files,
        variant,
        label = 'Attachments',
        children,
        class: className,
        'aria-label': ariaLabel,
        ...rest
    }: AttachmentListProps = $props();

    const MAX_DROP_CARDS = 3;
    const context = findAttachmentContext();
    const shown = $derived(files ?? context?.files ?? []);
    const look = $derived(variant ?? context?.variant ?? 'tiles');
    const dropCards = $derived.by(() => {
        const drag = files === undefined ? context?.drag : undefined;

        if (!drag) {
            return 0;
        }
        if (look === 'tiles' || drag.rejection !== undefined) {
            return 1;
        }

        return Math.min(Math.max(drag.count, 1), MAX_DROP_CARDS);
    });
    const layoutEasing = 'cubic-bezier(0.33, 1, 0.68, 1)';

    let list = $state<HTMLUListElement>();
    let resize: Animation | undefined;
    let empty = $state(untrack(() => shown.length === 0));
    let previous = untrack(() => shown);
    let previousDropCards = 0;
    let origin: DOMRect | undefined;
    let layoutDuration = 0;
    let placements = new WeakMap<Element, Placement>();

    function rendered(element: Element) {
        if (element.getClientRects().length === 0) {
            return false;
        }

        const { position } = getComputedStyle(element);

        return position !== 'absolute' && position !== 'fixed';
    }

    function siblingGap(node: HTMLElement) {
        const parent = node.parentElement;

        if (!parent) {
            return 0;
        }

        const style = getComputedStyle(parent);
        const column = style.display.includes('flex') && style.flexDirection.startsWith('column');
        const stacked = style.display.includes('grid') && !style.gridTemplateColumns.includes(' ');

        if (!column && !stacked) {
            return 0;
        }

        return Number.parseFloat(style.rowGap) || 0;
    }

    function collapsedBox(node: HTMLElement): Box {
        const siblings = Array.from(node.parentElement?.children ?? []).filter((child) => {
            return child !== node && rendered(child);
        });
        const leading = siblings.some((sibling) => {
            return node.compareDocumentPosition(sibling) & Node.DOCUMENT_POSITION_PRECEDING;
        });
        const gap = siblings.length > 0 ? siblingGap(node) : 0;

        return {
            height: 0,
            paddingTop: '0px',
            paddingBottom: '0px',
            marginTop: leading ? `${-gap}px` : '0px',
            marginBottom: leading ? '0px' : `${-gap}px`
        };
    }

    function measure(node: HTMLElement): Box {
        if (node.hidden) {
            return collapsedBox(node);
        }

        const style = getComputedStyle(node);

        return {
            height: node.getBoundingClientRect().height,
            paddingTop: style.paddingTop,
            paddingBottom: style.paddingBottom,
            marginTop: style.marginTop,
            marginBottom: style.marginBottom
        };
    }

    function place(node: HTMLElement, box: DOMRect) {
        const next = new WeakMap<Element, Placement>();

        for (const child of Array.from(node.children)) {
            if (!(child instanceof HTMLElement)) {
                continue;
            }

            const rect = child.getBoundingClientRect();

            next.set(child, {
                left: rect.left - box.left - node.clientLeft,
                top: rect.top - box.top - node.clientTop,
                width: child.offsetWidth,
                height: child.offsetHeight
            });
        }

        return next;
    }

    function settle(node: HTMLElement) {
        node.style.overflow = '';
        node.style.overflowClipMargin = '';
        resize = undefined;
        if (shown.length === 0 && dropCards === 0) {
            node.hidden = true;
            empty = true;
        }
    }

    function animateHeight(node: HTMLElement, from: Box, collapsing: boolean) {
        resize?.cancel();

        if (layoutDuration === 0 || typeof node.animate !== 'function') {
            settle(node);
            return;
        }

        const to = collapsing ? collapsedBox(node) : measure(node);

        if (from.height === to.height) {
            settle(node);
            return;
        }

        node.style.overflow = 'clip';
        node.style.overflowClipMargin = '6px';

        const animation = node.animate(
            [
                {
                    height: `${from.height}px`,
                    paddingTop: from.paddingTop,
                    paddingBottom: from.paddingBottom,
                    marginTop: from.marginTop,
                    marginBottom: from.marginBottom
                },
                {
                    height: `${to.height}px`,
                    paddingTop: to.paddingTop,
                    paddingBottom: to.paddingBottom,
                    marginTop: to.marginTop,
                    marginBottom: to.marginBottom
                }
            ],
            {
                duration: layoutDuration,
                easing: layoutEasing,
                fill: collapsing ? 'forwards' : 'none'
            }
        );

        resize = animation;
        animation.finished
            .then(() => {
                if (resize === animation) {
                    settle(node);
                    animation.cancel();
                }
            })
            .catch(() => undefined);
    }

    $effect.pre(() => {
        const collapsing = shown.length === 0 && dropCards === 0;
        const node = untrack(() => list);
        const added =
            dropCards > previousDropCards ||
            shown.some((file) => {
                return !previous.includes(file);
            });

        previous = shown;
        previousDropCards = dropCards;

        if (!node) {
            return;
        }

        layoutDuration = added
            ? getCssDuration(node, '--motion-duration-panel-in', 110)
            : getCssDuration(node, '--motion-duration-panel-out', 150);
        origin = node.getBoundingClientRect();
        placements = place(node, origin);

        const from = measure(node);

        if (!collapsing) {
            empty = false;
        }

        tick().then(() => {
            animateHeight(node, from, collapsing);
        });
    });

    function reflow(node: Element, { from, to }: Rects): AnimationConfig {
        const current = node.parentElement?.getBoundingClientRect();
        const shiftX = origin && current ? origin.left - current.left : 0;
        const shiftY = origin && current ? origin.top - current.top : 0;
        const dx = from.left - to.left - shiftX;
        const dy = from.top - to.top - shiftY;

        return {
            duration: dx === 0 && dy === 0 ? 0 : layoutDuration,
            easing: cubicOut,
            css: (_t, u) => {
                return `transform:translate(${u * dx}px,${u * dy}px)`;
            }
        };
    }

    function slide(node: Element): TransitionConfig {
        return {
            duration: layoutDuration || getCssDuration(node, '--motion-duration-panel-in', 110),
            easing: cubicOut,
            css: (_t, u) => {
                return `transform:translateY(${u * 100}%)`;
            }
        };
    }

    function enter(node: HTMLElement): TransitionConfig {
        return look === 'tuck' ? slide(node) : panelIn(node);
    }

    function leave(node: HTMLElement): TransitionConfig {
        const placement = placements.get(node);

        if (placement) {
            node.style.position = 'absolute';
            node.style.transform = '';
            node.style.left = `${placement.left}px`;
            node.style.top = `${placement.top}px`;
            node.style.width = `${placement.width}px`;
            node.style.height = `${placement.height}px`;
        }

        node.inert = true;

        return look === 'tuck' ? slide(node) : panelOut(node);
    }

    setAttachmentListContext({
        get variant() {
            return look;
        }
    });

    const tiltClass =
        '[&>li:nth-child(4n+1)]:[--attachment-tilt:-3deg] [&>li:nth-child(4n+2)]:[--attachment-tilt:1.5deg] [&>li:nth-child(4n+3)]:[--attachment-tilt:4deg] [&>li:nth-child(4n+4)]:[--attachment-tilt:-2deg]';
    const messageTuckClass =
        'in-data-[ui=message]:-mb-2 in-data-[ui=message]:h-25 in-data-[ui=message]:max-w-96 in-data-[ui=message]:gap-0 in-data-[ui=message]:px-4 in-data-[ui=message]:[&>li+li]:-ms-4 [&+[data-ui=message-content]]:min-w-40 [&:has(>li:nth-child(2))+[data-ui=message-content]]:min-w-68 [&:has(>li:nth-child(3))+[data-ui=message-content]]:min-w-[min(100%,calc(var(--spacing)*96))]';
</script>

<ul
    {...rest}
    bind:this={list}
    data-ui="attachment-list"
    data-variant={look}
    data-state={empty ? 'empty' : 'populated'}
    aria-label={ariaLabel ?? label}
    hidden={empty}
    class={cn(
        className,
        'relative flex min-w-0 max-w-full',
        look === 'tuck'
            ? [
                  'h-18 items-start gap-2 px-6 pt-2.5 [clip-path:inset(calc(var(--spacing)*-20)_calc(var(--spacing)*-6)_0)] [&>li:hover]:z-1 [&>li:last-child]:shrink-0 [&>li:has([data-ui=attachment-status][data-state=error])]:shrink-0',
                  tiltClass,
                  messageTuckClass
              ]
            : 'flex-wrap content-start gap-2.5 in-data-[from=user]:justify-end in-data-[ui=composer-card]:px-2.5 in-data-[ui=composer-card]:pt-2.5 in-data-[ui=message]:gap-2'
    )}
>
    {#each shown as file (file)}
        <li animate:reflow in:enter out:leave class="relative min-w-0">
            {#if children}
                {@render children(file)}
            {:else}
                <Item {file} />
            {/if}
        </li>
    {/each}
    {#each { length: dropCards } as _, index (index)}
        <li aria-hidden="true" in:enter out:leave class="relative min-w-0">
            <Drop />
        </li>
    {/each}
</ul>
