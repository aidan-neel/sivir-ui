<script lang="ts">
    import ChevronDownIcon from '@hugeicons/core-free-icons/ChevronDownIcon';
    import CreditCardIcon from '@hugeicons/core-free-icons/CreditCardIcon';
    import LifebuoyIcon from '@hugeicons/core-free-icons/LifebuoyIcon';
    import LogOutIcon from '@hugeicons/core-free-icons/LogOutIcon';
    import Settings01Icon from '@hugeicons/core-free-icons/Settings01Icon';
    import UserIcon from '@hugeicons/core-free-icons/UserIcon';
    import * as DropdownMenu from '@sivir-ui/svelte/components/dropdown-menu';
    import { Icon } from '@sivir-ui/svelte/components/icon';
    import Shortcut from '@sivir-ui/svelte/components/shortcut';

    let {
        variant = 'outline',
        size = 'md',
        disabled = false
    }: {
        variant?: 'outline' | 'secondary' | 'ghost';
        size?: 'sm' | 'md' | 'lg';
        disabled?: boolean;
    } = $props();
</script>

<DropdownMenu.Root>
    <DropdownMenu.Trigger {variant} {size} {disabled}>
        My account
        <Icon icon={ChevronDownIcon} size={16} class="text-foreground-muted" />
    </DropdownMenu.Trigger>
    <DropdownMenu.Content class="min-w-[16rem]">
        <DropdownMenu.Label>
            <span class="text-[0.7rem] text-foreground-muted">aidan@sivir.dev</span>
        </DropdownMenu.Label>
        <DropdownMenu.Item>
            <span class="flex items-center gap-2"><Icon icon={UserIcon} size={13} /> Profile</span>
            <Shortcut shortcut="shift+cmd+P" />
        </DropdownMenu.Item>
        <DropdownMenu.Item>
            <span class="flex items-center gap-2"
                ><Icon icon={CreditCardIcon} size={13} />
                Billing</span
            >
            <Shortcut shortcut="cmd+B" />
        </DropdownMenu.Item>
        <DropdownMenu.Item>
            <span class="flex items-center gap-2"
                ><Icon icon={Settings01Icon} size={13} />
                Settings</span
            >
            <Shortcut shortcut="cmd+," />
        </DropdownMenu.Item>
        <DropdownMenu.Item>
            <span class="flex items-center gap-2"
                ><Icon icon={LifebuoyIcon} size={13} />
                Help & feedback</span
            >
        </DropdownMenu.Item>
        <DropdownMenu.Item>
            <span class="flex items-center gap-2 text-[var(--color-error)]">
                <Icon icon={LogOutIcon} size={13} />
                Sign out
            </span>
            <Shortcut shortcut="shift+cmd+Q" />
        </DropdownMenu.Item>
    </DropdownMenu.Content>
</DropdownMenu.Root>
