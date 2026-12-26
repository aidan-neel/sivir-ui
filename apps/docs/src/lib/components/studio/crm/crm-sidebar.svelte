<script lang="ts">
    import BellOff from '@lucide/svelte/icons/bell-off';
    import CalendarClock from '@lucide/svelte/icons/calendar-clock';
    import ChartNoAxesColumn from '@lucide/svelte/icons/chart-no-axes-column';
    import ChevronsUpDown from '@lucide/svelte/icons/chevrons-up-down';
    import CircleCheck from '@lucide/svelte/icons/circle-check';
    import CirclePause from '@lucide/svelte/icons/circle-pause';
    import Handshake from '@lucide/svelte/icons/handshake';
    import RotateCcw from '@lucide/svelte/icons/rotate-ccw';
    import Search from '@lucide/svelte/icons/search';
    import UserRound from '@lucide/svelte/icons/user-round';
    import * as DropdownMenu from '@sivir-ui/svelte/components/dropdown-menu';
    import Shortcut from '@sivir-ui/svelte/components/shortcut';
    import * as Sidebar from '@sivir-ui/svelte/components/sidebar';
    import DitherAvatar from '../dither-avatar.svelte';
    import { ME } from './crm-stages.js';
    import { getCrm, VIEW_LABELS } from './crm-state.svelte.js';
    import type { DealView } from './crm-types.js';

    const crm = getCrm();
    const savedViews: {
        view: DealView;
        icon: typeof UserRound;
    }[] = [
        {
            view: 'mine',
            icon: UserRound
        },
        {
            view: 'closing',
            icon: CalendarClock
        },
        {
            view: 'stalled',
            icon: CirclePause
        },
        {
            view: 'closed',
            icon: CircleCheck
        }
    ];
</script>

{#snippet row(label: string, Icon: typeof UserRound, active: boolean, onclick: () => void)}
    <Sidebar.Item>
        <Sidebar.ItemButton
            {active}
            aria-current={active ? 'page' : undefined}
            class="data-[active]:bg-foreground/[0.07]"
            {onclick}
        >
            <Icon aria-hidden="true" />
            <Sidebar.ItemLabel>{label}</Sidebar.ItemLabel>
        </Sidebar.ItemButton>
    </Sidebar.Item>
{/snippet}

<Sidebar.Panel aria-label="Alder">
    <Sidebar.Header>
        <div class="flex h-9 items-center gap-2 px-2">
            <svg viewBox="0 0 20 20" class="size-5 shrink-0 text-primary" aria-hidden="true">
                <rect width="20" height="20" rx="5" fill="currentColor" />
                <path
                    d="M5.5 14 10 5.5 14.5 14M7.6 10.8h4.8"
                    fill="none"
                    stroke="var(--color-on-primary)"
                    stroke-width="1.75"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
            </svg>
            <span
                class="truncate [font-size:var(--font-size-body)] [font-weight:var(--font-weight-header)]"
            >
                Alder
            </span>
        </div>
        <Sidebar.Menu>
            <Sidebar.Item>
                <Sidebar.ItemButton
                    aria-haspopup="dialog"
                    class="text-foreground-muted"
                    onclick={() => {
                        crm.commandOpen = true;
                    }}
                >
                    <Search aria-hidden="true" />
                    <Sidebar.ItemLabel>Search</Sidebar.ItemLabel>
                    <Shortcut shortcut="cmd+k" class="max-md:hidden" />
                </Sidebar.ItemButton>
            </Sidebar.Item>
            {@render row('Overview', ChartNoAxesColumn, crm.screen === 'overview', crm.showOverview)}
            {@render row(
                VIEW_LABELS.open,
                Handshake,
                crm.screen === 'deals' && crm.view === 'open',
                () => crm.showView('open')
            )}
        </Sidebar.Menu>
    </Sidebar.Header>

    <Sidebar.Content>
        <Sidebar.Group>
            <Sidebar.GroupLabel>Views</Sidebar.GroupLabel>
            <Sidebar.GroupContent>
                <Sidebar.Menu>
                    {#each savedViews as { view, icon } (view)}
                        {@render row(
                            VIEW_LABELS[view],
                            icon,
                            crm.screen === 'deals' && crm.view === view,
                            () => crm.showView(view)
                        )}
                    {/each}
                </Sidebar.Menu>
            </Sidebar.GroupContent>
        </Sidebar.Group>
    </Sidebar.Content>

    <Sidebar.Footer class="md:max-[86rem]:mb-20">
        <DropdownMenu.Root>
            <DropdownMenu.Trigger
                variant="ghost"
                aria-label="Account"
                class="h-11 w-full justify-start px-2"
            >
                <DitherAvatar name={ME} size="sm" />
                <span class="min-w-0 flex-1 truncate text-left">{ME}</span>
                {#if crm.muted}
                    <BellOff aria-label="Notifications muted" class="text-foreground-muted" />
                {/if}
                <ChevronsUpDown aria-hidden="true" class="text-foreground-muted" />
            </DropdownMenu.Trigger>
            <DropdownMenu.Content>
                <DropdownMenu.CheckboxItem bind:checked={crm.muted}>
                    Mute notifications
                </DropdownMenu.CheckboxItem>
                <DropdownMenu.Separator />
                <DropdownMenu.Item callback={crm.reset}>
                    <span class="flex items-center gap-2">
                        <RotateCcw aria-hidden="true" />
                        Reset sample data
                    </span>
                </DropdownMenu.Item>
            </DropdownMenu.Content>
        </DropdownMenu.Root>
    </Sidebar.Footer>
</Sidebar.Panel>
