<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ConversationRootProps } from '.';
    import { type ConversationContext, setConversationContext } from './context.svelte';
    import { findFinishedReply, findPrompts } from './transcript';

    /** Leaves a prompt clear of the fade at the top of the transcript. */
    const PROMPT_INSET = 56;

    let {
        follow = $bindable(true),
        threshold = 80,
        children,
        class: className,
        ...rest
    }: ConversationRootProps = $props();

    let atBottom = $state(true);
    let scrollingToBottom = $state(false);
    let scrollingToPrompt = $state(false);
    let viewport = $state<HTMLDivElement>();
    let transcript = $state<HTMLElement>();
    let prompts = $state.raw<HTMLElement[]>([]);
    let latestReply = $state.raw<Element>();
    let seenReply = $state.raw<Element>();

    const replied = $derived(!follow && latestReply !== undefined && latestReply !== seenReply);

    const conversation: ConversationContext = {
        get follow() {
            return follow;
        },
        set follow(value) {
            follow = value;
        },
        get threshold() {
            return threshold;
        },
        get atBottom() {
            return atBottom;
        },
        set atBottom(value) {
            atBottom = value;
        },
        get scrollingToBottom() {
            return scrollingToBottom;
        },
        set scrollingToBottom(value) {
            scrollingToBottom = value;
        },
        get scrollingToPrompt() {
            return scrollingToPrompt;
        },
        set scrollingToPrompt(value) {
            scrollingToPrompt = value;
        },
        get viewport() {
            return viewport;
        },
        set viewport(value) {
            viewport = value;
        },
        get transcript() {
            return transcript;
        },
        set transcript(value) {
            transcript = value;
        },
        get prompts() {
            return prompts;
        },
        get replied() {
            return replied;
        },
        readTranscript() {
            if (!transcript) {
                return;
            }

            const found = findPrompts(transcript);
            const changed =
                found.length !== prompts.length ||
                found.some((prompt, index) => {
                    return prompt !== prompts[index];
                });

            if (changed) {
                prompts = found;
            }
            latestReply = findFinishedReply(transcript);
            if (follow) {
                seenReply = latestReply;
            }
        },
        scrollToBottom(behavior = 'auto') {
            follow = true;
            scrollingToPrompt = false;
            scrollingToBottom = behavior === 'smooth';
            if (!viewport) {
                scrollingToBottom = false;
                return;
            }
            viewport.scrollTo({ top: viewport.scrollHeight, behavior });
        },
        scrollToPrompt(prompt) {
            if (!viewport) {
                return;
            }

            const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            const offset =
                prompt.getBoundingClientRect().top - viewport.getBoundingClientRect().top;

            const end = viewport.scrollHeight - viewport.clientHeight;
            const top = Math.min(end, Math.max(0, viewport.scrollTop + offset - PROMPT_INSET));

            follow = false;
            scrollingToBottom = false;
            scrollingToPrompt = Math.abs(top - viewport.scrollTop) > 1;
            viewport.scrollTo({
                top,
                behavior: reducedMotion ? 'auto' : 'smooth'
            });
        }
    };

    setConversationContext(conversation);

    $effect(() => {
        if (follow) {
            seenReply = latestReply;
        }
    });
</script>

<div
    {...rest}
    data-ui="conversation"
    data-state={follow ? 'following' : 'paused'}
    class={cn(className, 'group/conversation relative min-h-0 overflow-hidden')}
>
    {@render children?.()}
</div>
