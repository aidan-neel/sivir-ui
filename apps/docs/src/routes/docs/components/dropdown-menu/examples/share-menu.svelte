<script lang="ts">
    import ChevronDownIcon from '@hugeicons/core-free-icons/ChevronDownIcon';
    import EyeOffIcon from '@hugeicons/core-free-icons/EyeOffIcon';
    import Files01Icon from '@hugeicons/core-free-icons/Files01Icon';
    import SendIcon from '@hugeicons/core-free-icons/SendIcon';
    import UserIcon from '@hugeicons/core-free-icons/UserIcon';
    import * as DropdownMenu from '@sivir-ui/svelte/components/dropdown-menu';
    import { Icon } from '@sivir-ui/svelte/components/icon';
    import Shortcut from '@sivir-ui/svelte/components/shortcut';
</script>

<DropdownMenu.Root>
    <DropdownMenu.Trigger variant="outline" size="md">
        <Icon icon={SendIcon} size={13} />
        Share
        <Icon icon={ChevronDownIcon} size={11} class="text-foreground-muted" />
    </DropdownMenu.Trigger>
    <DropdownMenu.Content class="min-w-[14rem]">
        <DropdownMenu.Label>Workspace</DropdownMenu.Label>
        <DropdownMenu.Item>
            <span class="flex items-center gap-2"
                ><Icon icon={UserIcon} size={13} />
                Invite collaborator</span
            >
        </DropdownMenu.Item>
        <DropdownMenu.Item>
            <span class="flex items-center gap-2"
                ><Icon icon={Files01Icon} size={13} />
                Copy link</span
            >
            <Shortcut shortcut="shift+cmd+C" />
        </DropdownMenu.Item>
        <DropdownMenu.Label>Public</DropdownMenu.Label>
        <DropdownMenu.Item>
            <span class="flex items-center gap-2"
                ><Icon icon={EyeOffIcon} size={13} />
                Make private</span
            >
        </DropdownMenu.Item>
    </DropdownMenu.Content>
</DropdownMenu.Root>
