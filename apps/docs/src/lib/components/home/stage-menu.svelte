<script lang="ts">
    import Check from '@lucide/svelte/icons/check';
    import { cn } from '@sivir-ui/svelte/utils';
    import type { Snippet } from 'svelte';
    import type { StageOption, StageScene } from './stage-loop';

    type MenuItem = {
        target: StageOption;
        label: string;
        selected: boolean;
    };

    let {
        scene,
        open,
        items,
        mark,
        class: className
    }: {
        scene: StageScene;
        open: boolean;
        items: readonly MenuItem[];
        mark: Snippet<[StageOption]>;
        class?: string;
    } = $props();

    const highlighted = $derived(items.findIndex((item) => item.target === scene.hovered));
    let lastHighlighted = $state(0);

    $effect.pre(() => {
        if (highlighted !== -1) {
            lastHighlighted = highlighted;
        }
    });
</script>

<div
    class={cn(
        'absolute top-full right-0 z-20 mt-1.5 rounded-[var(--radius-xl)] border border-border bg-card p-1 shadow-[var(--elevation-float)]',
        'origin-top-right transition-[opacity,scale,translate] ease-[var(--ease-out)] motion-reduce:transition-none',
        open
            ? 'translate-y-0 scale-100 opacity-100 duration-150'
            : '-translate-y-0.5 scale-[0.97] opacity-0 duration-75',
        className
    )}
>
    <div class="relative">
        <span
            class={cn(
                'absolute inset-x-0 top-0 h-[1.875rem] rounded-[var(--radius-lg)] bg-foreground/[0.06] transition-[translate,opacity] duration-150 ease-[var(--ease-out)] motion-reduce:transition-none',
                highlighted === -1 ? 'opacity-0' : 'opacity-100'
            )}
            style:translate={`0 ${lastHighlighted * 100}%`}
        ></span>
        {#each items as item (item.target)}
            <div
                data-target={item.target}
                class={cn(
                    'sivir-menu-item h-[1.875rem] gap-2 text-label transition-[scale]! duration-100',
                    scene.pressed === item.target && 'scale-[0.98]'
                )}
            >
                {@render mark(item.target)}
                <span class="flex-1 whitespace-nowrap">{item.label}</span>
                <Check
                    class={cn(
                        'size-3.5! transition-opacity duration-100 motion-reduce:transition-none',
                        item.selected ? 'opacity-100' : 'opacity-0'
                    )}
                />
            </div>
        {/each}
    </div>
</div>
