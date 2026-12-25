<script lang="ts">
    import { STAGES } from './crm-stages.js';
    import type { StageId } from './crm-types.js';

    let {
        stage
    }: {
        stage: StageId;
    } = $props();

    const filled = $derived((STAGES.indexOf(stage) + 1) * 20);
</script>

<svg
    viewBox="0 0 16 16"
    aria-hidden="true"
    class={[
        'size-4 shrink-0',
        stage === 'won' && 'text-[var(--color-success)]',
        stage === 'lost' && 'text-foreground-muted',
        stage !== 'won' && stage !== 'lost' && 'text-primary'
    ]}
>
    {#if stage === 'won' || stage === 'lost'}
        <circle cx="8" cy="8" r="7" fill="currentColor" />
        <path
            d={stage === 'won' ? 'M5 8.2 7.1 10.3 11 6' : 'M5.8 5.8 10.2 10.2 M10.2 5.8 5.8 10.2'}
            fill="none"
            stroke="var(--color-card)"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
        />
    {:else}
        <circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" stroke-width="1.5" />
        <circle
            cx="8"
            cy="8"
            r="2"
            fill="none"
            stroke="currentColor"
            stroke-width="4"
            pathLength="100"
            stroke-dasharray="{filled} 100"
            transform="rotate(-90 8 8)"
        />
    {/if}
</svg>
