<script lang="ts">
    import ChevronRightIcon from '@hugeicons/core-free-icons/ChevronRightIcon';
    import { Icon } from '@sivir-ui/svelte/components/icon';
    import { cn } from '@sivir-ui/svelte/utils';
    import type { BreadcrumbSeparatorProps } from '.';

    let { class: className, children, ...rest }: BreadcrumbSeparatorProps = $props();
</script>

{#if children}
    {@render children?.()}
{:else}
    <Icon
        icon={ChevronRightIcon}
        {...rest}
        size={14}
        class={cn(className, `text-foreground-muted`)}
    />
{/if}
