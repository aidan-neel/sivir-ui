<script lang="ts">
    import { Badge } from '@sivir-ui/svelte/components/badge';
    import { cn } from '@sivir-ui/svelte/utils';
    import { type StageStatus, statusLabels } from './stage-data';
    import type { StageOption, StageScene } from './stage-loop';
    import StageMenu from './stage-menu.svelte';
    import StageStatusIcon from './stage-status-icon.svelte';

    let { scene }: { scene: StageScene } = $props();

    const options: readonly StageStatus[] = ['progress', 'review', 'done'];
    const labels: readonly StageStatus[] = ['review', 'done'];

    let widths = $state<number[]>([]);

    const open = $derived(scene.menu === 'status');
    const engaged = $derived(open || scene.hovered === 'status-trigger');
    const labelWidth = $derived(widths[labels.indexOf(scene.status)]);
    const items = $derived(
        options.map((status) => ({
            target: `status-${status}` as const,
            label: statusLabels[status],
            selected: scene.status === status
        }))
    );

    function statusOf(target: StageOption) {
        return options.find((status) => target === `status-${status}`) ?? 'todo';
    }
</script>

<div class="relative w-fit">
    <div data-target="status-trigger" class="w-fit">
        <Badge
            variant="outline"
            class={cn(
                'transition-[scale]! duration-100!',
                engaged && 'bg-foreground/[0.06]',
                scene.pressed === 'status-trigger' && 'scale-[0.97]'
            )}
        >
            <StageStatusIcon status={scene.status} />
            <span
                class="relative block h-[1.25em] overflow-hidden transition-[width] duration-300 ease-[var(--ease-out)] motion-reduce:transition-none"
                style:width={labelWidth ? `${labelWidth}px` : undefined}
            >
                {#each labels as label, index (label)}
                    <span
                        bind:offsetWidth={widths[index]}
                        class={cn(
                            'block w-fit whitespace-nowrap transition-[opacity,translate] duration-200 ease-[var(--ease-out)] motion-reduce:transition-none',
                            index !== 0 && 'absolute top-0 left-0',
                            label === scene.status
                                ? 'translate-y-0 opacity-100'
                                : index === 0
                                  ? '-translate-y-1 opacity-0'
                                  : 'translate-y-1 opacity-0'
                        )}
                    >
                        {statusLabels[label]}
                    </span>
                {/each}
            </span>
        </Badge>
    </div>
    <StageMenu {scene} {open} {items} class="w-[10rem] md:right-auto md:left-0 md:origin-top-left">
        {#snippet mark(target)}
            <StageStatusIcon status={statusOf(target)} />
        {/snippet}
    </StageMenu>
</div>
