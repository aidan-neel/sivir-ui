<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ConversationEmptyProps } from '.';

    let {
        icon,
        title = 'What are we working on?',
        description,
        action,
        children,
        class: className,
        ...rest
    }: ConversationEmptyProps = $props();
</script>

<div
    {...rest}
    data-ui="conversation-empty"
    data-state="empty"
    class={cn(className, 'my-auto flex w-full flex-col items-center py-6 text-center')}
>
    {#if children}
        {@render children()}
    {:else}
        {#if icon}
            <div
                class="mb-5 flex size-14 items-center justify-center text-foreground-muted *:max-h-full *:max-w-full"
            >
                {@render icon()}
            </div>
        {/if}
        {#if title}
            <p
                class="text-[length:var(--font-size-title)] font-[var(--font-weight-header)] leading-label tracking-[var(--tracking-header)] text-balance text-foreground"
            >
                {title}
            </p>
        {/if}
        {#if description}
            <p class="mt-1.5 max-w-sm leading-body text-pretty text-foreground-muted">
                {description}
            </p>
        {/if}
        {#if action}
            <div class="mt-6 flex w-full justify-center text-start">{@render action()}</div>
        {/if}
    {/if}
</div>
