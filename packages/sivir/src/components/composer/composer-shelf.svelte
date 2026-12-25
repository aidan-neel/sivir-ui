<script lang="ts">
    import { themedSlide } from '@sivir-ui/svelte/transition';
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ComposerShelfProps } from '.';
    import { shelfSurface } from './variants';

    let { children, class: className, ...rest }: ComposerShelfProps = $props();
</script>

<div
    {...rest}
    transition:themedSlide
    data-ui="composer-shelf"
    role="group"
    class={cn(className, shelfSurface({ side: 'top' }), 'mx-4 -mb-[var(--border-size)]')}
>
    {@render children?.()}
</div>
