<script lang="ts">
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import DitherAvatar from '../dither-avatar.svelte';
    import { formatCompactMoney, formatDay, TODAY } from './crm-stages.js';
    import { getCrm } from './crm-state.svelte.js';

    const crm = getCrm();
</script>

<section class="flex min-w-0 flex-col gap-2">
    <Typography.Title level={3}>Closing next</Typography.Title>
    <div class="-mx-2 flex flex-col">
        {#each crm.closingNext as deal (deal.id)}
            <button
                type="button"
                class="flex h-11 items-center gap-2.5 rounded-[var(--radius-lg)] px-2 text-left transition-colors [transition-duration:var(--motion-duration-hover)] [font-size:var(--font-size-body)] hover:bg-foreground/[0.04] focus-visible:shadow-[var(--focus-ring)] focus-visible:outline-none"
                onclick={() => crm.showDeal(deal.id)}
            >
                <DitherAvatar name={deal.company} size="sm" shape="square" />
                <span class="min-w-0 flex-1 truncate">{deal.company}</span>
                <span
                    class={[
                        'tabular-nums',
                        deal.closes < TODAY ? 'text-[var(--color-error)]' : 'text-foreground-muted'
                    ]}
                >
                    {formatDay(deal.closes)}
                </span>
                <span class="w-14 text-right tabular-nums">{formatCompactMoney(deal.value)}</span>
            </button>
        {/each}
    </div>
</section>
