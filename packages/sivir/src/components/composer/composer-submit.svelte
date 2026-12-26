<script lang="ts">
    import ArrowUp from '@lucide/svelte/icons/arrow-up';
    import ListPlus from '@lucide/svelte/icons/list-plus';
    import LoaderCircle from '@lucide/svelte/icons/loader-circle';
    import Square from '@lucide/svelte/icons/square';
    import { Button } from '@sivir-ui/svelte/components/button';
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ComposerSubmitProps } from '.';
    import { getComposerContext } from './context.svelte';

    let {
        label = 'Send',
        queueLabel = 'Queue message',
        stopLabel = 'Stop response',
        loadingLabel = 'Sending',
        children,
        element = $bindable(),
        disabled = false,
        class: className,
        onclick,
        ...rest
    }: ComposerSubmitProps = $props();

    const context = getComposerContext();
    const iconClass =
        'col-start-1 row-start-1 transition-[opacity,filter,scale] [transition-duration:var(--motion-duration-swap)] ease-[var(--ease-out)] motion-reduce:transition-none';
    const shownIconClass = 'scale-100 opacity-100 blur-[0]';
    const hiddenIconClass =
        'scale-[var(--motion-swap-scale)] opacity-0 blur-[var(--motion-swap-blur)]';
    const empty = $derived(context.value.trim() === '');
    const action = $derived.by(() => {
        if (context.pending) {
            return 'pending';
        }
        if (context.generating === undefined && context.status === 'submitting') {
            return 'stop';
        }
        if (context.generating) {
            return empty ? 'stop' : 'queue';
        }
        return 'send';
    });
    const isPending = $derived(action === 'pending');
    const iconOnly = $derived(!children);
    const waiting = $derived(
        action === 'send' && empty && !context.allowEmpty && !context.disabled && !disabled
    );
    const neutral = $derived(action === 'stop' || waiting);
    const isDisabled = $derived(
        context.disabled || disabled || (action === 'send' && !context.allowEmpty && empty)
    );
    const actionLabel = $derived(
        action === 'stop'
            ? stopLabel
            : action === 'queue'
              ? queueLabel
              : isPending
                ? loadingLabel
                : label
    );

    function handleClick(event: MouseEvent) {
        onclick?.(event);
        if (!event.defaultPrevented && action === 'stop') {
            context.stop();
        }
    }
</script>

<Button
    bind:element
    size={iconOnly ? 'icon' : 'md'}
    {...rest}
    type={action === 'stop' || isPending ? 'button' : 'submit'}
    variant={neutral ? 'secondary' : 'primary'}
    data-ui="composer-submit"
    data-state={action}
    disabled={isDisabled}
    loading={iconOnly ? undefined : isPending}
    loadingLabel={iconOnly ? undefined : loadingLabel}
    aria-label={actionLabel}
    aria-busy={isPending}
    aria-disabled={isPending && iconOnly ? true : undefined}
    onclick={handleClick}
    class={cn(
        className,
        'shrink-0 rounded-[var(--radius-md)]',
        waiting && 'text-foreground-muted disabled:opacity-100'
    )}
>
    {#if children}
        {@render children({ action, generating: context.generating ?? false, empty })}
    {:else}
        <span class="grid size-4 place-items-center">
            <ArrowUp
                size={17}
                strokeWidth={2}
                aria-hidden="true"
                class={cn(iconClass, action === 'send' ? shownIconClass : hiddenIconClass)}
            />
            <ListPlus
                size={16}
                strokeWidth={2}
                aria-hidden="true"
                class={cn(iconClass, action === 'queue' ? shownIconClass : hiddenIconClass)}
            />
            <Square
                size={11}
                fill="currentColor"
                aria-hidden="true"
                class={cn(
                    iconClass,
                    'size-3 text-error',
                    action === 'stop' ? shownIconClass : hiddenIconClass
                )}
            />
            <span class={cn(iconClass, isPending ? shownIconClass : hiddenIconClass)}>
                <LoaderCircle
                    size={16}
                    strokeWidth={2}
                    aria-hidden="true"
                    class={cn(isPending && 'motion-safe:animate-spin')}
                />
            </span>
        </span>
    {/if}
</Button>
