<script lang="ts">
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { formatCompactMoney, OPEN_STAGES, STAGE_LABELS } from './crm-stages.js';
    import { getCrm } from './crm-state.svelte.js';
    import StageMark from './stage-mark.svelte';

    const crm = getCrm();
    const stages = $derived(
        OPEN_STAGES.map((stage) => {
            const value = crm.deals
                .filter((deal) => deal.stage === stage)
                .reduce((sum, deal) => sum + deal.value, 0);

            return {
                stage,
                value
            };
        })
    );
    const largest = $derived(Math.max(1, ...stages.map(({ value }) => value)));
</script>

<section class="flex min-w-0 flex-col gap-2">
    <Typography.Title level={3}>Pipeline</Typography.Title>
    <div class="-mx-2 flex flex-col">
        {#each stages as { stage, value } (stage)}
            <button
                type="button"
                class="flex flex-col gap-2 rounded-[var(--radius-lg)] px-2 py-2.5 text-left transition-colors [transition-duration:var(--motion-duration-hover)] hover:bg-foreground/[0.04] focus-visible:shadow-[var(--focus-ring)] focus-visible:outline-none"
                onclick={() => crm.showView('open', stage)}
            >
                <span class="flex w-full items-center gap-2 [font-size:var(--font-size-body)]">
                    <StageMark {stage} />
                    <span class="min-w-0 flex-1 truncate">{STAGE_LABELS[stage]}</span>
                    <span class="tabular-nums">{formatCompactMoney(value)}</span>
                </span>
                <span
                    aria-hidden="true"
                    class="block h-1.5 w-full overflow-hidden rounded-full bg-secondary"
                >
                    <span
                        class="block h-full rounded-full bg-primary transition-[width] [transition-duration:var(--motion-duration-panel)] ease-[var(--ease-out)] motion-reduce:transition-none"
                        style:width={`${(value / largest) * 100}%`}
                    ></span>
                </span>
            </button>
        {/each}
    </div>
</section>
