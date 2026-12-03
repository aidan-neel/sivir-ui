<script lang="ts">
    import CheckIcon from '@hugeicons/core-free-icons/CheckIcon';
    import ChevronDownIcon from '@hugeicons/core-free-icons/ChevronDownIcon';
    import StarIcon from '@hugeicons/core-free-icons/StarIcon';
    import * as DropdownMenu from '@sivir-ui/svelte/components/dropdown-menu';
    import { Icon } from '@sivir-ui/svelte/components/icon';

    const options = ['Most starred', 'Recently updated', 'Alphabetical', 'Oldest first'];
    let selected = $state(options[0]);
</script>

<DropdownMenu.Root>
    <DropdownMenu.Trigger variant="ghost" size="md" class="w-48 justify-between">
        <Icon icon={StarIcon} size={13} />
        {selected}
        <Icon icon={ChevronDownIcon} size={11} class="text-foreground-muted" />
    </DropdownMenu.Trigger>
    <DropdownMenu.Content class="w-48">
        {#each options as option (option)}
            <DropdownMenu.Item callback={() => (selected = option)}>
                <span>{option}</span>
                {#if selected === option}
                    <Icon icon={CheckIcon} size={12} class="ml-auto text-primary" />
                {/if}
            </DropdownMenu.Item>
        {/each}
    </DropdownMenu.Content>
</DropdownMenu.Root>
