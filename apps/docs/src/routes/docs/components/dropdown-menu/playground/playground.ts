import type { Placement } from '@sivir-ui/svelte/components/popover';

export type DropdownMenuTriggerVariant = 'outline' | 'secondary' | 'ghost';

export type DropdownMenuTriggerSize = 'sm' | 'md' | 'lg';

export type DropdownMenuSide = 'bottom' | 'top';

export type DropdownMenuAlign = 'start' | 'center' | 'end';

export type DropdownMenuSettings = {
    variant: DropdownMenuTriggerVariant;
    size: DropdownMenuTriggerSize;
    disabled: boolean;
    side: DropdownMenuSide;
    align: DropdownMenuAlign;
};

export const dropdownMenuDefaults: DropdownMenuSettings = {
    variant: 'outline',
    size: 'md',
    disabled: false,
    side: 'bottom',
    align: 'start'
};

export function dropdownMenuPlacement(settings: DropdownMenuSettings): Placement {
    if (settings.align === 'center') {
        return settings.side;
    }
    return `${settings.side}-${settings.align}`;
}

function rootTag(settings: DropdownMenuSettings) {
    const placement = dropdownMenuPlacement(settings);

    if (placement === 'bottom-start') {
        return '<DropdownMenu.Root>';
    }
    return `<DropdownMenu.Root placement="${placement}">`;
}

function triggerTag(settings: DropdownMenuSettings) {
    const disabled = settings.disabled ? ' disabled' : '';

    return `<DropdownMenu.Trigger variant="${settings.variant}" size="${settings.size}"${disabled}>`;
}

/** The hero's copyable source for the given settings. */
export function dropdownMenuCode(settings: DropdownMenuSettings) {
    return `<script lang="ts">
    import * as DropdownMenu from '@sivir-ui/svelte/components/dropdown-menu';
    import { Shortcut } from '@sivir-ui/svelte/components/shortcut';
    import ChevronDown from '@lucide/svelte/icons/chevron-down';
    import CreditCard from '@lucide/svelte/icons/credit-card';
    import LifeBuoy from '@lucide/svelte/icons/life-buoy';
    import LogOut from '@lucide/svelte/icons/log-out';
    import Settings from '@lucide/svelte/icons/settings';
    import User from '@lucide/svelte/icons/user';
</script>

${rootTag(settings)}
    ${triggerTag(settings)}
        My account
        <ChevronDown size={16} class="text-foreground-muted" />
    </DropdownMenu.Trigger>
    <DropdownMenu.Content class="min-w-[16rem]">
        <DropdownMenu.Label>
            <span class="text-[0.7rem] text-foreground-muted">aidan@sivir.dev</span>
        </DropdownMenu.Label>
        <DropdownMenu.Item>
            <span class="flex items-center gap-2"><User size={13} /> Profile</span>
            <Shortcut shortcut="shift+cmd+P" />
        </DropdownMenu.Item>
        <DropdownMenu.Item>
            <span class="flex items-center gap-2"><CreditCard size={13} /> Billing</span>
            <Shortcut shortcut="cmd+B" />
        </DropdownMenu.Item>
        <DropdownMenu.Item>
            <span class="flex items-center gap-2"><Settings size={13} /> Settings</span>
            <Shortcut shortcut="cmd+," />
        </DropdownMenu.Item>
        <DropdownMenu.Item>
            <span class="flex items-center gap-2"><LifeBuoy size={13} /> Help & feedback</span>
        </DropdownMenu.Item>
        <DropdownMenu.Item>
            <span class="flex items-center gap-2 text-[var(--color-error)]">
                <LogOut size={13} />
                Sign out
            </span>
            <Shortcut shortcut="shift+cmd+Q" />
        </DropdownMenu.Item>
    </DropdownMenu.Content>
</DropdownMenu.Root>
`;
}

export function changedDropdownMenuProps(settings: DropdownMenuSettings) {
    const keys: (keyof DropdownMenuSettings)[] = ['size', 'disabled', 'side', 'align'];

    return keys.filter((key) => {
        return settings[key] !== dropdownMenuDefaults[key];
    }).length;
}
