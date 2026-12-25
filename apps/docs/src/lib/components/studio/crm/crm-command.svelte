<script lang="ts">
    import ChartNoAxesColumn from '@lucide/svelte/icons/chart-no-axes-column';
    import Handshake from '@lucide/svelte/icons/handshake';
    import Plus from '@lucide/svelte/icons/plus';
    import * as Command from '@sivir-ui/svelte/components/command';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { formatMoney } from './crm-stages.js';
    import { getCrm } from './crm-state.svelte.js';

    const crm = getCrm();

    function openFromKeyboard(event: KeyboardEvent) {
        if (event.key.toLowerCase() !== 'k' || !(event.metaKey || event.ctrlKey)) {
            return;
        }

        if (event.defaultPrevented || event.shiftKey || event.altKey) {
            return;
        }

        if (document.querySelector('[aria-modal="true"]')) {
            return;
        }

        event.preventDefault();
        crm.commandOpen = true;
    }
</script>

<svelte:window onkeydown={openFromKeyboard} />

<Command.Root bind:open={crm.commandOpen}>
    <Command.Content>
        <Command.Search placeholder="Search deals and companies" />
        <Command.Results>
            <Command.Group heading="Go to">
                <Command.Item name="Overview" callback={crm.showOverview}>
                    <ChartNoAxesColumn size={14} aria-hidden="true" />
                    Overview
                </Command.Item>
                <Command.Item name="Deals" callback={() => crm.showView('open')}>
                    <Handshake size={14} aria-hidden="true" />
                    Deals
                </Command.Item>
                <Command.Item
                    name="New deal"
                    callback={() => {
                        crm.newDealOpen = true;
                    }}
                >
                    <Plus size={14} aria-hidden="true" />
                    New deal
                </Command.Item>
            </Command.Group>
            <Command.Group heading="Deals">
                {#each crm.deals as deal (deal.id)}
                    <Command.Item
                        name={`${deal.company} ${deal.title}`}
                        callback={() => crm.showDeal(deal.id)}
                    >
                        <span class="shrink-0">{deal.company}</span>
                        <Typography.Metadata class="min-w-0 flex-1 truncate">
                            {deal.title}
                        </Typography.Metadata>
                        <Typography.Metadata class="tabular-nums">
                            {formatMoney(deal.value)}
                        </Typography.Metadata>
                    </Command.Item>
                {/each}
            </Command.Group>
        </Command.Results>
    </Command.Content>
</Command.Root>
