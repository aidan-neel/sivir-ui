<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ComposerVoiceProps } from '.';
    import VoiceCancel from './composer-voice-cancel.svelte';
    import VoiceFinish from './composer-voice-finish.svelte';
    import VoiceTime from './composer-voice-time.svelte';
    import VoiceWave from './composer-voice-wave.svelte';
    import {
        type ComposerVoiceController,
        getComposerContext,
        setComposerVoiceContext
    } from './context.svelte';

    let {
        status = 'idle',
        level = 0,
        interim = '',
        error = 'Dictation is not available.',
        onFinish,
        onCancel,
        onRetry,
        startingLabel = 'Starting microphone',
        listeningLabel = 'Listening',
        finishingLabel = 'Finishing',
        finishLabel = 'Finish dictation',
        cancelLabel = 'Cancel dictation',
        retryLabel = 'Try again',
        class: className,
        children,
        onkeydown,
        onmousedown,
        'aria-label': ariaLabel = 'Dictation',
        ...rest
    }: ComposerVoiceProps = $props();

    const context = getComposerContext();
    let seconds = $state(0);

    const active = $derived(status !== 'idle');
    const message = $derived.by(() => {
        if (status === 'starting') {
            return startingLabel;
        }
        if (status === 'finishing') {
            return finishingLabel;
        }
        return status === 'error' ? error : listeningLabel;
    });

    const voice: ComposerVoiceController = {
        get status() {
            return status;
        },
        get level() {
            return level;
        },
        get interim() {
            return status === 'listening' || status === 'finishing' ? interim : '';
        },
        get message() {
            return message;
        },
        get seconds() {
            return seconds;
        },
        get finishLabel() {
            return finishLabel;
        },
        get finishingLabel() {
            return finishingLabel;
        },
        get cancelLabel() {
            return cancelLabel;
        },
        get retryLabel() {
            return retryLabel;
        },
        finish() {
            if (status === 'listening') {
                context.input?.focus({ preventScroll: true });
                onFinish?.();
            } else if (status === 'error' && onRetry) {
                context.input?.focus({ preventScroll: true });
                onRetry();
            }
        },
        cancel() {
            context.input?.focus({ preventScroll: true });
            onCancel?.();
        },
        handleKey(event: KeyboardEvent) {
            if (event.key === 'Escape') {
                voice.cancel();
                return true;
            }
            if (event.key === 'Enter') {
                voice.finish();
                return true;
            }
            return false;
        }
    };

    setComposerVoiceContext(voice);

    $effect.pre(() => {
        if (!active) {
            return;
        }

        context.voice = voice;
        context.caret = undefined;

        return () => {
            context.voice = undefined;
        };
    });

    $effect(() => {
        if (active && context.card?.contains(document.activeElement)) {
            context.input?.focus({ preventScroll: true });
        }
    });

    $effect(() => {
        if (status === 'starting') {
            seconds = 0;
        }
        if (status !== 'listening') {
            return;
        }

        const startedAt = performance.now();
        const timer = setInterval(() => {
            seconds = Math.floor((performance.now() - startedAt) / 1000);
        }, 250);

        seconds = 0;

        return () => {
            clearInterval(timer);
        };
    });

    function keepInputFocused(event: MouseEvent & { currentTarget: HTMLDivElement }) {
        onmousedown?.(event);
        event.preventDefault();
    }

    function handleKeydown(event: KeyboardEvent & { currentTarget: HTMLDivElement }) {
        onkeydown?.(event);
        if (!event.defaultPrevented && event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            voice.cancel();
        }
    }
</script>

<span role="status" class="sr-only">{active ? message : ''}</span>
{#if active}
    <div
        {...rest}
        data-ui="composer-voice"
        data-state={status}
        role="group"
        aria-label={ariaLabel}
        class={cn(
            className,
            'flex w-full min-w-0 items-center gap-2 px-2 pb-2 transition-opacity [transition-duration:var(--motion-duration-panel)] ease-[var(--ease-out)] motion-reduce:transition-none starting:opacity-0'
        )}
        onkeydown={handleKeydown}
        onmousedown={keepInputFocused}
    >
        {#if children}
            {@render children()}
        {:else}
            <VoiceCancel />
            <VoiceWave />
            <VoiceTime />
            <VoiceFinish />
        {/if}
    </div>
{/if}
