<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ConversationRailProps } from '.';
    import { getConversationContext } from './context.svelte';
    import { describePrompt, readPrompt } from './transcript';

    let {
        children,
        class: className,
        'aria-label': ariaLabel = 'Prompts',
        ...rest
    }: ConversationRailProps = $props();

    const CARD_INSET = 8;
    const READING_LINE = 0.4;
    const TICK_WIDTH = 28;

    const conversation = getConversationContext();
    let rail = $state<HTMLElement>();
    let card = $state<HTMLDivElement>();
    let current = $state(0);
    let pointed = $state<number>();
    let cardTop = $state(0);
    let moving = $state(false);
    let chosen: HTMLElement | undefined;

    const prompts = $derived(conversation.prompts);
    const visible = $derived(prompts.length > 1);
    const preview = $derived.by(() => {
        const prompt = pointed === undefined ? undefined : prompts[pointed];

        if (pointed === undefined || !prompt || !conversation.transcript) {
            return undefined;
        }
        return describePrompt(conversation.transcript, prompt, pointed);
    });

    function tickWidth(index: number) {
        const resting = index === current ? 24 : 14;

        if (pointed === undefined) {
            return resting;
        }

        const reach = [28, 20, 16][Math.abs(index - pointed)] ?? 14;

        return index === current ? Math.max(reach, 22) : reach;
    }

    function locate() {
        const viewport = conversation.viewport;

        if (!viewport || prompts.length === 0) {
            return;
        }
        if (chosen && prompts.includes(chosen)) {
            current = prompts.indexOf(chosen);
            return;
        }

        const bounds = viewport.getBoundingClientRect();
        const atEnd = viewport.scrollTop + viewport.clientHeight >= viewport.scrollHeight - 1;
        const line = atEnd ? bounds.bottom : bounds.top + bounds.height * READING_LINE;
        const passed = prompts.filter((prompt) => {
            return prompt.getBoundingClientRect().top <= line;
        });

        current = Math.max(0, passed.length - 1);
    }

    function release() {
        chosen = undefined;
    }

    function choose(index: number) {
        chosen = prompts[index];
        current = index;
        conversation.scrollToPrompt(prompts[index]);
    }

    function point(index: number, tick: HTMLElement) {
        if (!rail) {
            return;
        }

        const bounds = tick.getBoundingClientRect();

        moving = pointed !== undefined;
        pointed = index;
        cardTop = bounds.top - rail.getBoundingClientRect().top + bounds.height / 2;
    }

    function unpoint() {
        pointed = undefined;
    }

    function handleKeydown(event: KeyboardEvent, index: number) {
        const last = prompts.length - 1;
        const target = {
            ArrowDown: Math.min(last, index + 1),
            ArrowUp: Math.max(0, index - 1),
            Home: 0,
            End: last
        }[event.key];

        if (event.key === 'Escape') {
            unpoint();
        }
        if (target === undefined) {
            return;
        }
        event.preventDefault();
        rail?.querySelectorAll('button')[target]?.focus();
    }

    $effect(() => {
        const viewport = conversation.viewport;

        if (!viewport || prompts.length === 0) {
            return;
        }

        const observer = new ResizeObserver(locate);
        const gestures = ['wheel', 'touchmove', 'pointerdown', 'keydown'];

        observer.observe(viewport);
        if (conversation.transcript) {
            observer.observe(conversation.transcript);
        }
        viewport.addEventListener('scroll', locate, { passive: true });
        for (const gesture of gestures) {
            viewport.addEventListener(gesture, release, { passive: true });
        }

        return () => {
            observer.disconnect();
            viewport.removeEventListener('scroll', locate);
            for (const gesture of gestures) {
                viewport.removeEventListener(gesture, release);
            }
        };
    });

    $effect(() => {
        if (!card || !rail || !preview) {
            return;
        }

        const half = card.offsetHeight / 2 + CARD_INSET;

        cardTop = Math.min(Math.max(cardTop, half), Math.max(half, rail.clientHeight - half));
    });
</script>

<nav
    {...rest}
    bind:this={rail}
    data-ui="conversation-rail"
    data-state={visible ? 'visible' : 'hidden'}
    aria-label={ariaLabel}
    aria-hidden={!visible}
    class={cn(
        className,
        'pointer-events-none absolute inset-y-0 left-[max(var(--spacing)*4,calc((100%-var(--container-3xl,48rem))/2-var(--spacing)*5))] z-10 hidden items-center sm:flex'
    )}
>
    {#if visible}
        <div
            role="presentation"
            class="pointer-events-auto flex max-h-[70%] flex-col"
            onpointerleave={unpoint}
        >
            {#each prompts as prompt, index (index)}
                <button
                    type="button"
                    aria-label={readPrompt(prompt)}
                    aria-current={index === current ? 'true' : undefined}
                    tabindex={index === current ? 0 : -1}
                    class="group/tick flex h-3.5 min-h-0 w-9 items-center rounded-[var(--radius-sm)] outline-none focus-visible:shadow-[var(--focus-ring)] hover:cursor-[var(--ui-cursor-interactive)]"
                    onclick={() => choose(index)}
                    onpointerenter={(event) => point(index, event.currentTarget)}
                    onfocus={(event) => {
                        if (event.currentTarget.matches(':focus-visible')) {
                            point(index, event.currentTarget);
                        }
                    }}
                    onblur={unpoint}
                    onkeydown={(event) => handleKeydown(event, index)}
                >
                    <span
                        aria-hidden="true"
                        style:width="{TICK_WIDTH}px"
                        style:scale="{tickWidth(index) / TICK_WIDTH} 1"
                        class={cn(
                            'h-0.5 shrink-0 origin-left rounded-full transition-[scale,background-color] [transition-duration:var(--motion-duration-panel)] ease-[var(--ease-out)] motion-reduce:transition-none',
                            index === current ? 'bg-foreground' : 'bg-foreground/20'
                        )}
                    ></span>
                </button>
            {/each}
        </div>
        {#if preview}
            <div
                bind:this={card}
                aria-hidden="true"
                data-ui="conversation-rail-preview"
                style:top="{cardTop}px"
                class={cn(
                    'sivir-modal-frame absolute left-[calc(100%+var(--spacing))] w-72 -translate-y-1/2 px-3.5 py-3 text-[length:var(--font-size-label)] leading-body shadow-[var(--elevation-float)] motion-reduce:transition-none motion-safe:starting:-translate-x-1 motion-safe:starting:opacity-0',
                    moving
                        ? 'transition-[top] [transition-duration:var(--motion-duration-panel)] ease-[var(--ease-out)]'
                        : 'transition-[opacity,translate] [transition-duration:var(--motion-duration-panel)] ease-[var(--ease-out)]'
                )}
            >
                {#if children}
                    {@render children(preview)}
                {:else}
                    <p class="line-clamp-2 font-label text-foreground">{preview.prompt}</p>
                    {#if preview.reply}
                        <p class="mt-1 line-clamp-2 text-foreground-muted">{preview.reply}</p>
                    {/if}
                {/if}
            </div>
        {/if}
    {/if}
</nav>
