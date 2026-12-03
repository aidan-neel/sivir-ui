import type { TabsVariant } from '@sivir-ui/svelte/components/tabs';

export type TabsOrientation = 'horizontal' | 'vertical';

export type TabsSettings = {
    variant: TabsVariant;
    orientation: TabsOrientation;
    disabledTab: boolean;
};

export const tabsDefaults: TabsSettings = {
    variant: 'default',
    orientation: 'horizontal',
    disabledTab: false
};

export const tabsListClass: Record<TabsOrientation, string> = {
    horizontal: '',
    vertical: 'min-w-28'
};

function rootProps(settings: TabsSettings) {
    const props = ['bind:value={activeTab}'];

    if (settings.orientation !== tabsDefaults.orientation) {
        props.push(`orientation="${settings.orientation}"`);
    }
    if (settings.variant !== tabsDefaults.variant) {
        props.push(`variant="${settings.variant}"`);
    }
    return props;
}

function listClassProp(orientation: TabsOrientation) {
    const listClass = tabsListClass[orientation];

    if (!listClass) {
        return '';
    }
    return ` class="${listClass}"`;
}

function filesTrigger(settings: TabsSettings) {
    if (settings.disabledTab) {
        return '<Tabs.Trigger value="files" disabled>Files</Tabs.Trigger>';
    }
    return '<Tabs.Trigger value="files">Files</Tabs.Trigger>';
}

export function tabsCode(settings: TabsSettings) {
    return `<script lang="ts">
    import * as Tabs from '@sivir-ui/svelte/components/tabs';

    const panels = [
        {
            value: 'overview',
            rows: [
                { label: 'Deploys this week', detail: '3' },
                { label: 'Rollbacks', detail: '0' },
                { label: 'Error rate', detail: '0.02%' }
            ]
        },
        {
            value: 'activity',
            rows: [
                { label: 'Maya merged the Safari fix', detail: '2h ago' },
                { label: 'Theo opened a pull request', detail: '5h ago' },
                { label: 'Checks passed on main', detail: '6h ago' }
            ]
        },
        {
            value: 'files',
            rows: [
                { label: 'checkout/pay.ts', detail: '+42 −8' },
                { label: 'billing/invoice.ts', detail: '+12 −3' },
                { label: 'checkout/spinner.svelte', detail: '+5 −5' }
            ]
        }
    ];

    let activeTab = $state('overview');
</script>

<div class="flex justify-center p-3 sm:p-6">
    <div class="w-full max-w-sm">
        <Tabs.Root ${rootProps(settings).join(' ')}>
            <Tabs.List${listClassProp(settings.orientation)}>
                <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
                <Tabs.Trigger value="activity">Activity</Tabs.Trigger>
                ${filesTrigger(settings)}
            </Tabs.List>
            {#each panels as panel (panel.value)}
                <Tabs.Content value={panel.value} class="pt-2">
                    <ul class="m-0 flex list-none flex-col divide-y divide-border p-0">
                        {#each panel.rows as row (row.label)}
                            <li
                                class="flex items-center justify-between gap-4 py-2.5 [font-size:var(--font-size-body)]"
                            >
                                <span class="truncate text-foreground">{row.label}</span>
                                <span class="shrink-0 tabular-nums text-foreground-muted">
                                    {row.detail}
                                </span>
                            </li>
                        {/each}
                    </ul>
                </Tabs.Content>
            {/each}
        </Tabs.Root>
    </div>
</div>
`;
}

export function changedTabsProps(settings: TabsSettings) {
    const keys = Object.keys(tabsDefaults) as (keyof TabsSettings)[];

    return keys.filter((key) => {
        return key !== 'variant' && settings[key] !== tabsDefaults[key];
    }).length;
}
