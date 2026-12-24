<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { Snippet } from 'svelte';

    type Props = {
        children: Snippet;
        class?: string;
        heading: string;
    };

    let { children, class: className, heading, ...rest }: Props = $props();
</script>

<div
    {...rest}
    data-ui="command-group"
    role="group"
    aria-label={heading}
    class="flex flex-col pt-0.5 not-has-[[role=option]:not([hidden])]:hidden"
>
    <p
        class={cn(
            className,
            'sivir-menu-label block px-2.5 pt-2 pb-1.5'
        )}
    >
        {heading}
    </p>

    {@render children?.()}
</div>
