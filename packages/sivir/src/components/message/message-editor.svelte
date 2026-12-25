<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import { cn } from '@sivir-ui/svelte/utils';
    import { untrack } from 'svelte';
    import type { MessageEditorProps } from '.';

    let {
        value = $bindable(''),
        onSubmit,
        onCancel,
        submitLabel = 'Send',
        cancelLabel = 'Cancel',
        actions,
        'aria-label': ariaLabel = 'Edit message',
        class: className,
        ...rest
    }: MessageEditorProps = $props();

    const empty = $derived(value.trim() === '');

    function submit() {
        if (!empty) {
            onSubmit?.(value.trim());
        }
    }

    function cancel() {
        onCancel?.();
    }

    function handleKeydown(event: KeyboardEvent) {
        if (event.key === 'Escape') {
            event.preventDefault();
            cancel();
        }
        if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
            event.preventDefault();
            submit();
        }
    }

    function focusEnd(field: HTMLTextAreaElement) {
        untrack(() => {
            field.focus();
            field.setSelectionRange(field.value.length, field.value.length);
        });
    }

    function fitContent(field: HTMLTextAreaElement) {
        void value;
        field.style.height = 'auto';
        field.style.height = `${field.scrollHeight}px`;
    }
</script>

<form
    {...rest}
    data-ui="message-editor"
    class={cn(
        className,
        'flex w-full max-w-lg flex-col rounded-[var(--radius-xl)] bg-secondary text-foreground'
    )}
    onsubmit={(event) => {
        event.preventDefault();
        submit();
    }}
>
    <textarea
        {@attach focusEnd}
        {@attach fitContent}
        bind:value
        rows="1"
        aria-label={ariaLabel}
        class="max-h-60 w-full resize-none bg-transparent px-3.5 pt-2.5 pb-2 leading-relaxed outline-none [font-size:var(--font-size-body)]"
        onkeydown={handleKeydown}
    ></textarea>
    <div class="flex items-center justify-end gap-1 p-1.5">
        {#if actions}
            {@render actions({ empty, submit, cancel })}
        {:else}
            <Button
                variant="quiet"
                size="sm"
                class="text-foreground-muted hover:text-foreground"
                onclick={cancel}
                >{cancelLabel}</Button
            >
            <Button type="submit" size="sm" disabled={empty}>{submitLabel}</Button>
        {/if}
    </div>
</form>
