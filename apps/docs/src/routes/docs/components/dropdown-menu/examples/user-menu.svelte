<script lang="ts">
    import ChevronDownIcon from '@hugeicons/core-free-icons/ChevronDownIcon';
    import CreditCardIcon from '@hugeicons/core-free-icons/CreditCardIcon';
    import FolderGit2Icon from '@hugeicons/core-free-icons/FolderGit2Icon';
    import HelpCircleIcon from '@hugeicons/core-free-icons/HelpCircleIcon';
    import LogOutIcon from '@hugeicons/core-free-icons/LogOutIcon';
    import Settings01Icon from '@hugeicons/core-free-icons/Settings01Icon';
    import UserIcon from '@hugeicons/core-free-icons/UserIcon';
    import * as DropdownMenu from '@sivir-ui/svelte/components/dropdown-menu';
    import { Icon } from '@sivir-ui/svelte/components/icon';
</script>

<DropdownMenu.Root>
    <DropdownMenu.Trigger variant="outline" size="md">
        <Icon icon={UserIcon} size={13} />
        Aidan
        <Icon icon={ChevronDownIcon} size={11} class="text-foreground-muted" />
    </DropdownMenu.Trigger>
    <DropdownMenu.Content class="min-w-[14rem]">
        <DropdownMenu.Label>Account</DropdownMenu.Label>
        <DropdownMenu.Item>
            <span class="flex items-center gap-2"><Icon icon={UserIcon} size={13} /> Profile</span>
        </DropdownMenu.Item>
        <DropdownMenu.Item>
            <span class="flex items-center gap-2"
                ><Icon icon={FolderGit2Icon} size={13} />
                Your projects</span
            >
        </DropdownMenu.Item>
        <DropdownMenu.Item>
            <span class="flex items-center gap-2"
                ><Icon icon={CreditCardIcon} size={13} />
                Billing</span
            >
        </DropdownMenu.Item>

        <DropdownMenu.Label>Settings</DropdownMenu.Label>
        <DropdownMenu.Item>
            <span class="flex items-center gap-2"
                ><Icon icon={Settings01Icon} size={13} />
                Preferences</span
            >
        </DropdownMenu.Item>
        <DropdownMenu.Item>
            <span class="flex items-center gap-2"
                ><Icon icon={HelpCircleIcon} size={13} />
                Help &amp; support</span
            >
        </DropdownMenu.Item>
        <DropdownMenu.Item>
            <span class="flex items-center gap-2"
                ><Icon icon={LogOutIcon} size={13} />
                Log out</span
            >
        </DropdownMenu.Item>
    </DropdownMenu.Content>
</DropdownMenu.Root>
