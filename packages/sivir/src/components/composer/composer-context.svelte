<script lang="ts">
    import * as Popover from '@sivir-ui/svelte/components/popover';
    import type { ComposerContextProps } from '.';
    import Content from './composer-context-content.svelte';
    import Trigger from './composer-context-trigger.svelte';
    import {
        type ComposerUsageController,
        getComposerContext,
        setComposerUsageContext
    } from './context.svelte';
    import { EdgeReveal } from './edge-reveal.svelte';
    import { toSpans } from './tokens';

    let {
        segments,
        limit,
        variant = 'ring',
        compactAt,
        compacting = false,
        onCompact,
        children
    }: ComposerContextProps = $props();

    const NEARLY_FULL = 0.8;

    const context = getComposerContext();
    const spans = $derived(toSpans(segments, limit));
    const used = $derived(
        segments.reduce((total, segment) => {
            return total + Math.max(segment.tokens, 0);
        }, 0)
    );

    const reveal = new EdgeReveal();

    const usage: ComposerUsageController = {
        get variant() {
            return variant;
        },
        get spans() {
            return spans;
        },
        get used() {
            return used;
        },
        get limit() {
            return limit;
        },
        get compactAt() {
            return compactAt;
        },
        get nearlyFull() {
            return used >= (compactAt ?? limit * NEARLY_FULL);
        },
        get compacting() {
            return compacting;
        },
        get compactable() {
            return onCompact !== undefined;
        },
        get details() {
            return children;
        },
        reveal,
        compact() {
            if (!compacting) {
                onCompact?.();
            }
        }
    };

    setComposerUsageContext(usage);

    $effect.pre(() => {
        context.usage = usage;

        return () => {
            context.usage = undefined;
        };
    });

    $effect(() => {
        if (reveal.revealed) {
            return reveal.follow();
        }
    });

    $effect(() => {
        return reveal.close;
    });
</script>

{#if variant === 'ring'}
    <Popover.Root placement="top-end">
        {#if children}
            {@render children()}
        {:else}
            <Trigger />
            <Content />
        {/if}
    </Popover.Root>
{/if}
