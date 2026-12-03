<script lang="ts">
    import { Icon } from '@sivir-ui/svelte/components/icon';
    import { cn } from '@sivir-ui/svelte/utils';
    import type { BadgeProps } from '.';
    import { badge } from './variants';

    let {
        variant = 'secondary',
        children,
        class: classProp,
        href,
        icon,
        iconSize = 13,
        dot = false,
        ...rest
    }: BadgeProps = $props();
</script>

{#snippet inner()}
    {#if icon}
        <Icon {icon} size={iconSize} class="text-foreground-muted" />
    {/if}
    {#if dot}
        <span
            data-badge-dot
            aria-hidden="true"
            class="size-1.5 shrink-0 rounded-full bg-current opacity-60"
        ></span>
    {/if}
    {@render children?.()}
{/snippet}

{#if href}
    <a
        data-ui="badge"
        data-variant={variant}
        {href}
        class={cn(classProp, badge({ variant }))}
        {...rest}
    >
        {@render inner()}
    </a>
{:else}
    <div
        data-ui="badge"
        data-variant={variant}
        role="status"
        class={cn(classProp, badge({ variant }))}
        {...rest}
    >
        {@render inner()}
    </div>
{/if}
