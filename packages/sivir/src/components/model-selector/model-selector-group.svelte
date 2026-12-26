<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ModelSelectorGroupProps } from '.';

    let {
        heading,
        children,
        class: className,
        'aria-label': ariaLabel,
        ...rest
    }: ModelSelectorGroupProps = $props();
</script>

<div
    {...rest}
    role="group"
    aria-label={ariaLabel ?? heading}
    data-ui="model-selector-group"
    class={cn(className, 'not-last:mb-1.5 not-has-[[role=option]]:hidden')}
>
    {#if heading}
        <div aria-hidden="true" class="sivir-menu-label">{heading}</div>
    {/if}
    {@render children?.()}
</div>
