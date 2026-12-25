<script lang="ts">
    import { ScrollArea } from '@sivir-ui/svelte/components/scroll-area';
    import { cn } from '@sivir-ui/svelte/utils';
    import { untrack } from 'svelte';
    import type { ConversationContentProps } from '.';
    import { getConversationContext } from './context.svelte';

    let {
        children,
        class: className,
        transcriptClass,
        'aria-label': ariaLabel = 'Conversation',
        tabindex,
        style,
        onscroll,
        onscrollend,
        onwheel,
        ontouchstart,
        onpointerdown,
        ...rest
    }: ConversationContentProps = $props();

    const FADE_TOP = 48;
    const FADE_BOTTOM = 64;

    const conversation = getConversationContext();
    let scrollable = $state(false);
    let viewport = $state<HTMLDivElement>();
    let fadeTop = $state(0);
    let fadeBottom = $state(0);
    let previousScrollTop = 0;
    let userScrollIntent = false;

    function isNearBottom(viewport: HTMLDivElement) {
        const remaining = viewport.scrollHeight - viewport.clientHeight - viewport.scrollTop;
        return remaining <= Math.max(0, conversation.threshold);
    }

    function measure(viewport: HTMLDivElement) {
        const hidden = viewport.scrollHeight - viewport.clientHeight;

        scrollable = hidden > 1;
        fadeTop = Math.min(FADE_TOP, Math.max(0, viewport.scrollTop));
        fadeBottom = Math.min(FADE_BOTTOM, Math.max(0, hidden - viewport.scrollTop));
        const nearBottom = isNearBottom(viewport);
        conversation.atBottom = nearBottom;
        if (nearBottom && !conversation.scrollingToPrompt) {
            conversation.follow = true;
            conversation.scrollingToBottom = false;
        }
        return nearBottom;
    }

    function startUserScroll() {
        userScrollIntent = true;
        conversation.scrollingToPrompt = false;
    }

    function handleScroll(viewport: HTMLDivElement) {
        const nextScrollTop = viewport.scrollTop;
        const nearBottom = measure(viewport);

        if (
            !nearBottom &&
            (userScrollIntent ||
                (!conversation.scrollingToBottom && nextScrollTop < previousScrollTop - 1))
        ) {
            conversation.follow = false;
            conversation.scrollingToBottom = false;
        }

        previousScrollTop = nextScrollTop;
        userScrollIntent = false;
    }

    function observeViewport(viewport: HTMLDivElement) {
        untrack(() => {
            conversation.viewport = viewport;
            previousScrollTop = viewport.scrollTop;
            measure(viewport);
        });

        const transcript = viewport.querySelector<HTMLElement>(
            '[data-ui="conversation-transcript"]'
        );
        let frame = 0;
        const mutations = new MutationObserver(() => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(conversation.readTranscript);
        });
        const observer = new ResizeObserver(() => {
            if (conversation.follow) {
                conversation.scrollToBottom('auto');
            } else {
                measure(viewport);
            }
        });
        observer.observe(viewport);
        if (transcript) {
            observer.observe(transcript);
            mutations.observe(transcript, {
                attributeFilter: ['data-from', 'data-state'],
                childList: true,
                subtree: true
            });
            untrack(() => {
                conversation.transcript = transcript;
                conversation.readTranscript();
            });
        }

        $effect(() => {
            if (conversation.follow && !conversation.scrollingToBottom) {
                viewport.scrollTop = viewport.scrollHeight;
            }
        });

        return () => {
            observer.disconnect();
            mutations.disconnect();
            cancelAnimationFrame(frame);
            if (conversation.viewport === viewport) {
                conversation.viewport = undefined;
                conversation.transcript = undefined;
            }
        };
    }

    $effect(() => {
        if (viewport) {
            return observeViewport(viewport);
        }
    });
</script>

<!-- Named overflow regions need a focus target for reliable keyboard scrolling. -->
<ScrollArea
    bind:element={viewport}
    showCues={false}
    {...rest}
    data-ui="conversation-content"
    data-state={conversation.follow ? 'following' : 'paused'}
    role="log"
    aria-label={ariaLabel}
    style="{style ?? ''};--conversation-fade-top:{fadeTop}px;--conversation-fade-bottom:{fadeBottom}px"
    aria-live="polite"
    aria-relevant="additions text"
    tabindex={tabindex ?? (scrollable ? 0 : undefined)}
    class={cn(
        className,
        'h-full min-h-0 [&>[data-ui=conversation-content]]:[scrollbar-gutter:stable] [&>[data-ui=conversation-content]]:[mask-image:linear-gradient(to_bottom,transparent,black_var(--conversation-fade-top,0px),black_calc(100%-var(--conversation-fade-bottom,0px)),transparent)] [&>[data-ui=conversation-content]:focus-visible]:outline-2 [&>[data-ui=conversation-content]:focus-visible]:-outline-offset-2 [&>[data-ui=conversation-content]:focus-visible]:outline-primary/50'
    )}
    onscroll={(event) => {
        handleScroll(event.currentTarget);
        onscroll?.(event);
    }}
    onscrollend={(event) => {
        conversation.scrollingToBottom = false;
        measure(event.currentTarget);
        conversation.scrollingToPrompt = false;
        onscrollend?.(event);
    }}
    onwheel={(event) => {
        startUserScroll();
        onwheel?.(event);
    }}
    ontouchstart={(event) => {
        startUserScroll();
        ontouchstart?.(event);
    }}
    onpointerdown={(event) => {
        startUserScroll();
        onpointerdown?.(event);
    }}
>
    <div
        data-ui="conversation-transcript"
        class={cn(
            transcriptClass,
            'mx-auto flex min-h-full w-full max-w-3xl flex-col gap-8 px-4 py-6 sm:px-6',
            'sm:group-has-data-[ui=conversation-rail]/conversation:px-[clamp(var(--spacing)*6,calc(var(--spacing)*15-(100%-var(--container-3xl,48rem))/2),var(--spacing)*15)]'
        )}
    >
        {@render children?.()}
    </div>
</ScrollArea>
