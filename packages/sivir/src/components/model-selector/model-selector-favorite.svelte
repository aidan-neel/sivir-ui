<script lang="ts">
    import Star from '@lucide/svelte/icons/star';
    import { Button } from '@sivir-ui/svelte/components/button';
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ModelSelectorFavoriteProps } from '.';
    import { getModelSelectorContext } from './context.svelte';

    let { class: className, 'aria-label': ariaLabel = 'Favorite' }: ModelSelectorFavoriteProps =
        $props();

    const context = getModelSelectorContext();
    const favorited = $derived(
        context.active ? context.favorites.includes(context.active.value) : false
    );

    function toggle() {
        if (context.active) {
            context.toggleFavorite(context.active.value);
        }
    }
</script>

<Button
    variant="ghost"
    size="icon"
    aria-label={ariaLabel}
    aria-pressed={favorited}
    data-ui="model-selector-favorite"
    class={cn(
        className,
        '-my-1 -mr-1 size-7 shrink-0 text-foreground-muted hover:text-foreground aria-pressed:text-warning'
    )}
    onclick={toggle}
>
    <Star aria-hidden="true" fill={favorited ? 'currentColor' : 'none'} />
</Button>
