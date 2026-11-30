<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { StageStatus } from './stage-data';

    let {
        status,
        class: className
    }: {
        status: StageStatus;
        class?: string;
    } = $props();

    const progress: Record<StageStatus, number> = {
        todo: 0,
        progress: 50,
        review: 75,
        done: 100
    };

    const done = $derived(status === 'done');
</script>

<svg
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    class={cn(
        'size-[0.875rem] shrink-0',
        status === 'todo' ? 'text-foreground-muted' : 'text-primary',
        className
    )}
>
    <circle cx="7" cy="7" r="5.75" stroke="currentColor" stroke-width="1.5" />
    <circle
        cx="7"
        cy="7"
        r="1.75"
        stroke="currentColor"
        stroke-width="3.5"
        pathLength="100"
        stroke-dasharray="100"
        stroke-dashoffset={100 - progress[status]}
        transform="rotate(-90 7 7)"
        class={cn(
            'transition-[stroke-dashoffset] duration-300 ease-[var(--ease-out)] motion-reduce:transition-none',
            status === 'todo' && 'opacity-0'
        )}
    />
    <circle
        cx="7"
        cy="7"
        r="6.5"
        fill="currentColor"
        class={cn(
            'transition-opacity delay-100 duration-200 motion-reduce:transition-none',
            done ? 'opacity-100' : 'opacity-0'
        )}
    />
    <path
        d="M4.2 7.2 6.1 9.1 9.8 5.2"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        pathLength="100"
        stroke-dasharray="100"
        stroke-dashoffset={done ? 0 : 100}
        class={cn(
            'stroke-[var(--color-on-primary)] transition-[stroke-dashoffset,opacity] delay-150 duration-300 ease-[var(--ease-out)] motion-reduce:transition-none',
            done ? 'opacity-100' : 'opacity-0'
        )}
    />
</svg>
