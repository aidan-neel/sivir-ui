<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import { cn } from '@sivir-ui/svelte/utils';
    import type { QuestionActionProps } from '.';
    import { getQuestionContext } from './context.svelte';

    let {
        children,
        class: className,
        disabled = false,
        onclick,
        ...rest
    }: QuestionActionProps = $props();

    const context = getQuestionContext();
    let element = $state<HTMLButtonElement | HTMLAnchorElement>();

    $effect(() => {
        return context.registerCancel(() => {
            element?.click();
        });
    });
</script>

<Button
    bind:element
    {...rest}
    type="button"
    variant="quiet"
    size="sm"
    data-ui="question-cancel"
    aria-keyshortcuts="Escape"
    disabled={context.disabled || context.busy || disabled}
    class={cn(className, 'group me-auto')}
    onclick={(event: MouseEvent) => {
        onclick?.(event);
        if (!event.defaultPrevented) {
            context.cancel(event);
        }
    }}
>
    {#if children}
        {@render children()}
    {:else}
        Skip
    {/if}
    <kbd
        aria-hidden="true"
        class="ms-0.5 font-sans text-[length:var(--font-size-badge)] [font-weight:var(--font-weight-body)] text-foreground-muted [@media(hover:none)]:hidden"
    >
        Esc
    </kbd>
</Button>
