<script lang="ts">
    import ArrowDown from '@lucide/svelte/icons/arrow-down';
    import { cn, pressable } from '@sivir-ui/svelte/utils';
    import type { ConversationScrollButtonProps } from '.';
    import { getConversationContext } from './context.svelte';

    let {
        label = 'Scroll to end',
        reply,
        class: className,
        onclick,
        ...rest
    }: ConversationScrollButtonProps = $props();

    const conversation = getConversationContext();
    const visible = $derived(!conversation.follow && !conversation.atBottom);
    let replied = $state(false);

    /** Keeps the last content in place while the button fades out. */
    $effect(() => {
        if (visible) {
            replied = conversation.replied;
        }
    });

    function scrollToBottom() {
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        conversation.scrollToBottom(reducedMotion ? 'auto' : 'smooth');
    }
</script>

<div class="pointer-events-none absolute inset-x-0 bottom-3 z-10 flex justify-center px-4">
    <button
        {...rest}
        type="button"
        use:pressable
        data-ui="conversation-scroll-button"
        data-state={visible ? 'visible' : 'hidden'}
        data-replied={replied ? '' : undefined}
        aria-hidden={!visible}
        disabled={!visible}
        tabindex={visible ? undefined : -1}
        class={cn(
            className,
            'sivir-press pointer-events-auto inline-flex h-9 max-w-full items-center gap-2 rounded-full border-[length:var(--border-size)] border-border bg-card px-3 text-[length:var(--font-size-label)] font-label text-foreground shadow-[var(--elevation-float)] transition-[background-color,opacity,translate,transform,scale] [transition-duration:var(--motion-duration-hover)] ease-[var(--ease-out)] hover:cursor-[var(--ui-cursor-interactive)] hover:bg-secondary focus-visible:outline-none focus-visible:shadow-[var(--focus-ring)] motion-reduce:translate-y-0 motion-reduce:transition-none',
            visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-1.5 opacity-0'
        )}
        onclick={(event) => {
            scrollToBottom();
            onclick?.(event);
        }}
    >
        {#if reply && replied}
            {@render reply()}
            <ArrowDown
                size={14}
                strokeWidth={2}
                aria-hidden="true"
                class="shrink-0 text-foreground-muted"
            />
        {:else}
            <ArrowDown size={15} strokeWidth={2} aria-hidden="true" class="shrink-0" />
            {label}
        {/if}
    </button>
</div>
