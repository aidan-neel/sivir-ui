<script lang="ts">
    import { themedSlide } from '@sivir-ui/svelte/transition';
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ComposerShelfItemProps } from '.';

    let { children, actions, class: className, ...rest }: ComposerShelfItemProps = $props();
</script>

<div
    {...rest}
    transition:themedSlide
    data-ui="composer-shelf-item"
    class={cn(
        className,
        'group/shelf-item flex h-9 shrink-0 items-center gap-2 rounded-[var(--radius-md)] ps-2.5 pe-1 text-sm leading-body transition-[background-color] [transition-duration:var(--motion-duration-hover)] motion-reduce:transition-none hover:bg-foreground/[0.05] focus-within:bg-foreground/[0.05]'
    )}
>
    <div class="min-w-0 flex-1 truncate">
        {@render children?.()}
    </div>
    {#if actions}
        <div
            data-ui="composer-shelf-item-actions"
            class="flex max-w-0 shrink-0 items-center gap-0.5 overflow-hidden opacity-0 transition-opacity [transition-duration:var(--motion-duration-hover)] motion-reduce:transition-none group-focus-within/shelf-item:max-w-none group-focus-within/shelf-item:overflow-visible group-focus-within/shelf-item:opacity-100 group-hover/shelf-item:max-w-none group-hover/shelf-item:overflow-visible group-hover/shelf-item:opacity-100 [@media(hover:none)]:max-w-none [@media(hover:none)]:overflow-visible [@media(hover:none)]:opacity-100 [&_[data-variant=ghost]]:h-7 [&_[data-variant=ghost]]:rounded-[var(--radius-sm)] [&_[data-variant=ghost]]:text-label [&_[data-variant=ghost]:not([data-size=icon])]:gap-1.5 [&_[data-variant=ghost]:not([data-size=icon])]:px-2 [&_[data-size=icon]]:w-7 [&_[data-size=icon]]:min-w-7 [&_[data-size=icon]]:text-foreground-muted [&_[data-size=icon]:hover]:text-foreground [&_svg]:size-3.5"
        >
            {@render actions()}
        </div>
    {/if}
</div>
