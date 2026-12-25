<script lang="ts">
    import CircleAlert from '@lucide/svelte/icons/circle-alert';
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ComposerProps, ComposerStatus } from '.';
    import {
        type ComposerMenuController,
        type ComposerUsageController,
        type ComposerVoiceController,
        setComposerContext
    } from './context.svelte';

    let {
        value = $bindable(''),
        status = 'idle',
        generating,
        disabled = false,
        allowEmpty = false,
        onSubmit,
        onStop,
        class: className,
        children,
        ...rest
    }: ComposerProps = $props();

    let form: HTMLFormElement | undefined;
    let pending = $state(false);
    let caret = $state<number>();
    let input = $state.raw<HTMLTextAreaElement>();
    let card = $state.raw<HTMLElement>();
    let menu = $state.raw<ComposerMenuController>();
    let voice = $state.raw<ComposerVoiceController>();
    let usage = $state.raw<ComposerUsageController>();
    const effectiveStatus = $derived<ComposerStatus>(
        status === 'submitting' || pending ? 'submitting' : status
    );
    const errorNoticeClass = 'sivir-error-notice';

    const context = setComposerContext({
        get value() {
            return value;
        },
        set value(next: string) {
            value = next;
        },
        get status() {
            return effectiveStatus;
        },
        get disabled() {
            return disabled;
        },
        get allowEmpty() {
            return allowEmpty;
        },
        get generating() {
            return generating;
        },
        get pending() {
            return pending || (generating !== undefined && status === 'submitting');
        },
        get caret() {
            return caret;
        },
        set caret(next: number | undefined) {
            caret = next;
        },
        get input() {
            return input;
        },
        set input(next: HTMLTextAreaElement | undefined) {
            input = next;
        },
        get card() {
            return card;
        },
        set card(next: HTMLElement | undefined) {
            card = next;
        },
        get menu() {
            return menu;
        },
        set menu(next: ComposerMenuController | undefined) {
            menu = next;
        },
        get voice() {
            return voice;
        },
        set voice(next: ComposerVoiceController | undefined) {
            voice = next;
        },
        get usage() {
            return usage;
        },
        set usage(next: ComposerUsageController | undefined) {
            usage = next;
        },
        submit() {
            if (!disabled && !pending && !voice) {
                form?.requestSubmit();
            }
        },
        stop() {
            if (
                !disabled &&
                (generating || (generating === undefined && status === 'submitting'))
            ) {
                onStop?.();
            }
        }
    });

    async function handleSubmit(event: SubmitEvent) {
        event.preventDefault();
        if (
            context.disabled ||
            context.pending ||
            context.voice ||
            (!context.allowEmpty && context.value.trim() === '')
        ) {
            return;
        }

        pending = true;
        try {
            await onSubmit?.(context.value, event);
        } finally {
            pending = false;
        }
    }
</script>

<div
    data-ui="composer"
    data-state={effectiveStatus}
    data-disabled={disabled || undefined}
    data-generating={generating || undefined}
    data-voice={voice?.status}
    aria-busy={pending}
    class="group/composer w-full"
>
    <div
        data-state={effectiveStatus}
        class="max-h-0 overflow-hidden transition-[max-height] [transition-duration:var(--motion-duration-panel)] ease-[var(--ease-out)] motion-reduce:transition-none data-[state=error]:max-h-24"
    >
        <div
            data-ui="composer-error"
            role={effectiveStatus === 'error' ? 'alert' : undefined}
            aria-hidden={effectiveStatus !== 'error'}
            class={cn(
                errorNoticeClass,
                'ml-4 group-has-[[data-ui=composer-shelf]]/composer:ml-8'
            )}
            data-state={effectiveStatus}
        >
            <CircleAlert size={14} strokeWidth={2} aria-hidden="true" />
            <span>Message could not be sent.</span>
        </div>
    </div>

    <form
        bind:this={form}
        {...rest}
        data-ui="composer-form"
        data-state={effectiveStatus}
        data-disabled={disabled || undefined}
        data-generating={generating || undefined}
        aria-busy={pending}
        onsubmit={handleSubmit}
        class={cn(className, 'isolate flex w-full min-w-0 flex-col')}
    >
        {@render children?.()}
    </form>
</div>
